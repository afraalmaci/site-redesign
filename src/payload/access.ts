import { Forbidden, type Access, type CollectionBeforeChangeHook, type FieldAccess, type PayloadRequest } from "payload";

/**
 * Role helpers. Every collection's access rules build on these. A user can have several roles
 * (e.g. editor + recruiter); each one adds what it allows.
 * - admin:     everything, including users, offices and site structure.
 * - editor:    all website content (pages, news, cases, services…); not job applications.
 * - recruiter: vacancies, applications and CVs of their own offices.
 */
export type Role = "admin" | "editor" | "recruiter";

/** The roles of a user (also reads the single "role" of sessions from before roles could be combined). */
export function rolesOf(user: unknown): Role[] {
  if (!user || typeof user !== "object") return [];
  const u = user as { roles?: unknown; role?: unknown };
  if (Array.isArray(u.roles)) return u.roles.filter((r): r is Role => typeof r === "string");
  return typeof u.role === "string" ? [u.role as Role] : [];
}
const userHas = (user: unknown, ...roles: Role[]) => rolesOf(user).some((r) => roles.includes(r));

export const hasRole = (req: PayloadRequest, role: Role) => userHas(req.user, role);

export const isAdmin: Access = ({ req }) => hasRole(req, "admin");
export const isAdminOrEditor: Access = ({ req }) => userHas(req.user, "admin", "editor");

/** Admin menu: website content, hidden from users who are only recruiters. */
export const hiddenForRecruiters = ({ user }: { user: unknown }) => Boolean(user) && !userHas(user, "admin", "editor");
/** Admin menu: site structure (menu, footer, logo, sections, offices, privacy text) is for admins only. */
export const hiddenUnlessAdmin = ({ user }: { user: unknown }) => !userHas(user, "admin");
/** Admin menu: applications and CVs, for admins and recruiters only. */
export const hiddenForEditors = ({ user }: { user: unknown }) => Boolean(user) && !userHas(user, "admin", "recruiter");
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
  if (userHas(req.user, "admin", "editor")) return true;
  const own = userOfficeIds(req);
  // No data yet: the admin asks whether to show "Create New" and open the form; the office is
  // filled in there (their own one by default) and checked on every save by keepInOwnOffice.
  const office = data?.office;
  if (office === undefined || office === null) return own.length > 0;
  const id = typeof office === "object" ? office.id : office;
  return own.includes(id);
};

/** A user who works per office only: a recruiter without the admin or editor role. */
export const officeBound = (req: PayloadRequest) => hasRole(req, "recruiter") && !userHas(req.user, "admin", "editor");

/**
 * Before every save of a vacancy (drafts and autosave included): an office-bound recruiter can
 * only put it in one of their own offices. Access rules alone check the office a vacancy has
 * before the change, so without this it could be moved to another office afterwards.
 */
export const keepInOwnOffice: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  if (!req.user || !officeBound(req)) return data;
  const office = data?.office ?? originalDoc?.office;
  const id = typeof office === "object" && office !== null ? (office as { id: number }).id : office;
  if (!userOfficeIds(req).includes(id as number)) throw new Forbidden(req.t);
  return data;
};

/** New vacancy of an office-bound recruiter: starts in their (first) office. */
export const ownOfficeByDefault = ({ req }: { req: PayloadRequest }) => (officeBound(req) ? userOfficeIds(req)[0] : undefined);
