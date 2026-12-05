import type { Access, FieldAccess, PayloadRequest } from "payload";

/** Role helpers. Every collection's access rules build on these. */
export const hasRole = (req: PayloadRequest, role: "admin" | "editor") =>
  Boolean(req.user && "role" in req.user && req.user.role === role);

export const isAdmin: Access = ({ req }) => hasRole(req, "admin");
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

/** Office ids assigned to the logged-in editor (relations may arrive as ids or populated docs). */
export function userOfficeIds(req: PayloadRequest): number[] {
  const offices = req.user && "offices" in req.user ? (req.user.offices as unknown) : undefined;
  if (!Array.isArray(offices)) return [];
  return offices
    .map((o) => (typeof o === "object" && o !== null && "id" in o ? (o as { id: number }).id : o))
    .filter((id): id is number => typeof id === "number");
}

/**
 * Admins: everything. Editors: only documents whose office (at `path`) is one of theirs.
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

/** Create: admins anywhere, editors only for one of their own offices. */
export const createInOwnOffice: Access = ({ req, data }) => {
  if (!req.user) return false;
  if (hasRole(req, "admin")) return true;
  const office = data?.office;
  const id = typeof office === "object" && office !== null ? office.id : office;
  return userOfficeIds(req).includes(id);
};
