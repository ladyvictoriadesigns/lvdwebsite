/**
 * Which Gmail login the studio's own alerts and invitations send from.
 *
 * The studio's Google Workspace account (hello@, the CHECKLIST_GMAIL_* settings
 * the venue checklist emails already use) comes first. GMAIL_USER /
 * GMAIL_APP_PASSWORD is only a fallback, so alerts keep going if the hello@
 * login is ever missing. Once the business account is confirmed working, the
 * fallback settings can be removed from Vercel.
 */
export function studioMailLogin(): { user: string; pass: string } | null {
  const logins = [
    [process.env.CHECKLIST_GMAIL_USER, process.env.CHECKLIST_GMAIL_APP_PASSWORD],
    [process.env.GMAIL_USER, process.env.GMAIL_APP_PASSWORD],
  ];
  for (const [rawUser, rawPass] of logins) {
    const user = rawUser?.trim();
    const pass = rawPass?.replace(/\s/g, "");
    if (user && pass) return { user, pass };
  }
  return null;
}
