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
