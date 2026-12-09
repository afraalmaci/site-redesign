import type { Access, FieldAccess, PayloadRequest } from "payload";

/**
 * Role helpers. Every collection's access rules build on these.
 * - admin:     everything, including users, offices and site structure.
 * - editor:    all website content (pages, news, cases, services…); not job applications.
 * - recruiter: only vacancies, applications and CVs of their own offices.
 */
export type Role = "admin" | "editor" | "recruiter";

export const hasRole = (req: PayloadRequest, role: Role) =>
  Boolean(req.user && "role" in req.user && req.user.role === role);

export const isAdmin: Access = ({ req }) => hasRole(req, "admin");
export const isAdminOrEditor: Access = ({ req }) => hasRole(req, "admin") || hasRole(req, "editor");

/** Admin menu: recruiters only see vacancies, applications and contact persons. */
export const hiddenForRecruiters = ({ user }: { user: unknown }) =>
  Boolean(user && typeof user === "object" && "role" in user && user.role === "recruiter");
/** Admin menu: site structure (menu, footer, logo, sections, offices, privacy text) is for admins only. */
export const hiddenUnlessAdmin = ({ user }: { user: unknown }) =>
  !(user && typeof user === "object" && "role" in user && user.role === "admin");
/** Admin menu: applications and CVs are for admins and recruiters only. */
export const hiddenForEditors = ({ user }: { user: unknown }) =>
  Boolean(user && typeof user === "object" && "role" in user && user.role === "editor");
export const isAdminField: FieldAccess = ({ req }) => hasRole(req, "admin");
export const isLoggedIn: Access = ({ req }) => Boolean(req.user);
export const anyone: Access = () => true;

/** Admins see every user; everyone else only themselves. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (hasRole(req, "admin")) return true;
  return { id: { equals: req.user.id } };
};

/** Drafts are visible to logged-in users only; the public sees published documents. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true;
  return { _status: { equals: "published" } };
};

/** Office ids assigned to the logged-in recruiter (relations may arrive as ids or populated docs). */
export function userOfficeIds(req: PayloadRequest): number[] {
  // Only recruiters work per office; an office list left over from an earlier role does not count.
  if (!hasRole(req, "recruiter")) return [];
  const offices = req.user && "offices" in req.user ? (req.user.offices as unknown) : undefined;
  if (!Array.isArray(offices)) return [];
  return offices
    .map((o) => (typeof o === "object" && o !== null && "id" in o ? (o as { id: number }).id : o))
    .filter((id): id is number => typeof id === "number");
}

/**
 * Admins: everything. Recruiters: only documents whose office (at `path`) is one of theirs.
 * Editors: nothing (used for applications and CVs, which are personal data).
 * Use for read/update/delete; `create` needs `createInOwnOffice` (queries don't apply there).
 */
export const adminOrOwnOffice =
  (path: string): Access =>
  ({ req }) => {
    if (!req.user) return false;
    if (hasRole(req, "admin")) return true;
    const ids = userOfficeIds(req);
    return ids.length ? { [path]: { in: ids } } : false;
  };

/** Vacancies: admins and editors everything, recruiters only their own offices. */
export const contentOrOwnOffice =
  (path: string): Access =>
  (args) =>
    hasRole(args.req, "editor") || adminOrOwnOffice(path)(args);

/** Create a vacancy: admins and editors anywhere, recruiters only for one of their own offices. */
export const createInOwnOffice: Access = ({ req, data }) => {
  if (!req.user) return false;
  if (hasRole(req, "admin") || hasRole(req, "editor")) return true;
  const office = data?.office;
  const id = typeof office === "object" && office !== null ? office.id : office;
  return userOfficeIds(req).includes(id);
};
