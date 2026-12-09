/** "Log out" at the top right of every admin screen (Payload's own one is at the bottom of the long side menu). */
export function LogoutLink() {
  return (
    <a
      href="/admin/logout"
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: "var(--theme-text)",
        textDecoration: "none",
        border: "1px solid var(--theme-elevation-150)",
        borderRadius: 4,
        padding: "5px 12px",
        whiteSpace: "nowrap",
      }}
    >
      Log out
    </a>
  );
}
