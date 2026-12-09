/** Under the login form: there is no sign-up on purpose; an admin creates each account. */
export function LoginHelp() {
  return (
    <p style={{ fontSize: 13, color: "var(--theme-elevation-500)", marginTop: 16, lineHeight: 1.45 }}>
      No account yet? Accounts are not created here: ask an admin to add you under <strong>Settings → Users</strong>. They
      give you your email address and a first password; you can change it after logging in (click your picture at the top
      right).
    </p>
  );
}
