import nodemailer from "nodemailer";
import { getReminderCandidates, markReminderSent, reminderAlreadyHandled, type ReminderCandidate } from "./partial-leads";
import { studioMailLogin } from "./studio-mail";

/**
 * The finish-your-inquiry reminder: ONE warm email to someone who started an
 * inquiry, gave an email (now asked on step 1), and then went quiet for 24
 * hours. Sent from the studio's hello@ account through the same login the
 * lead alerts use. The partial row is stamped (reminder_sent_at) before the
 * send, so no one can ever receive it twice; if the send itself fails, that
 * person simply doesn't get a reminder rather than risking a duplicate.
 *
 * Needs supabase/partial-leads-reminder.sql applied; until then the daily
 * cron reports the reminder column as unavailable and sends nothing.
 */

const SITE = "https://www.ladyvictoriadesigns.com";
const HOURS_QUIET = 24;

const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

function formUrl(partial: ReminderCandidate) {
  const path = partial.page && partial.page.startsWith("/") ? partial.page
    : partial.form === "reserve" ? "/welcome" : "/inquire";
  const url = new URL(path, SITE);
  url.searchParams.set("utm_source", "email");
  url.searchParams.set("utm_medium", "email");
  url.searchParams.set("utm_campaign", "finish_your_inquiry");
  return url.toString();
}

// Same sender the lead form blocks (src/app/api/leads/route.ts).
const BLOCKED_EMAILS = new Set(["emmahines23@gmail.com", "emmahines23@gamil.com"]);

export function isTestOrBlocked(partial: Pick<ReminderCandidate, "email" | "name">) {
  const email = partial.email.trim().toLowerCase();
  if (BLOCKED_EMAILS.has(email)) return true;
  return /\btest\b/i.test(partial.name || "") || /(^|[^a-z])test([^a-z]|$)/i.test(email.split("@")[0]) || email.endsWith("@example.com");
}

export function buildReminderEmail(partial: ReminderCandidate) {
  const firstName = (partial.name || "").trim().split(/\s+/)[0] || "there";
  const celebration = (partial.celebration_type || "celebration").toLowerCase();
  const href = formUrl(partial);
  const subject = "Your Lady Victoria Designs inquiry is saved";
  const paragraphs = [
    `Hi ${firstName},`,
    `You recently started an inquiry with Lady Victoria Designs about your ${celebration}. If you would still like to share your plans with us, the form takes just a couple of minutes.`,
    `No pressure at all if your plans have changed. And if you would rather talk it through first, just reply to this email.`,
  ];
  const font = "font:15px/1.6 Arial, Helvetica, sans-serif;color:#222222";
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:16px;${font}">
<div style="max-width:600px">
${paragraphs.map((p) => `<p style="margin:0 0 14px">${escapeHtml(p)}</p>`).join("\n")}
<p style="margin:0 0 14px"><a href="${escapeHtml(href)}" style="color:#1a4fa0">Continue your inquiry</a></p>
<p style="margin:0 0 24px">Warmly,<br>Irene<br>Lady Victoria Designs</p>
<p style="margin:0;font-size:12px;color:#888888">You&rsquo;re receiving this because you began an inquiry at ladyvictoriadesigns.com. One reminder only; we won&rsquo;t email about this again.</p>
</div></body></html>`;
  const text = [...paragraphs, `Continue your inquiry: ${href}`, "Warmly,\nIrene\nLady Victoria Designs"].join("\n\n");
  return { subject, html, text };
}

async function sendReminder(partial: ReminderCandidate) {
  const login = studioMailLogin();
  if (!login) return false;
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com", port: 465, secure: true,
    connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000,
    auth: { user: login.user, pass: login.pass },
  });
  const email = buildReminderEmail(partial);
  try {
    await transporter.sendMail({
      from: `Irene at Lady Victoria Designs <${login.user}>`,
      replyTo: login.user,
      to: partial.email,
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    return true;
  } catch (error) {
    console.error("Finish-your-inquiry reminder failed.", { partialId: partial.id, error: error instanceof Error ? error.message : error });
    return false;
  }
}

/** Daily cron entry point: claim each due partial, then send its one reminder. */
export async function runPartialReminders(now = new Date()) {
  void now;
  const { available, candidates } = await getReminderCandidates(HOURS_QUIET);
  if (!available) return { available: false, sent: 0, claimed: 0, candidates: 0 };
  let claimed = 0;
  let sent = 0;
  let skipped = 0;
  const seen = new Set<string>();
  for (const partial of candidates) {
    const email = partial.email.trim().toLowerCase();
    // One reminder per person, not per visit; never to someone who already inquired,
    // to a known blocked sender, or to an obvious test entry.
    if (seen.has(email) || isTestOrBlocked(partial) || await reminderAlreadyHandled(email)) {
      skipped++;
      continue;
    }
    seen.add(email);
    // Stamp first: the stamp is the claim, so overlapping runs can never
    // send the same person two reminders.
    if (!await markReminderSent(partial.id)) continue;
    claimed++;
    if (await sendReminder(partial)) sent++;
  }
  return { available: true, sent, claimed, skipped, candidates: candidates.length };
}
