-- Finish-your-inquiry reminder for partial_leads: one gentle email, 24 hours
-- after a visitor leaves an inquiry unfinished, but only when they gave an
-- email. reminder_sent_at is stamped when that email goes out so it can never
-- send twice. Written by src/lib/partial-reminder-emails.ts, driven by the
-- /api/cron/partial-inquiry-reminders Vercel cron.
--
-- APPLY BEFORE (OR WITH) THE CODE THAT READS THIS COLUMN: until it exists,
-- the reminder job quietly reports itself unavailable and sends nothing.
-- Safe to run more than once.

alter table public.partial_leads
  add column if not exists reminder_sent_at timestamptz;

comment on column public.partial_leads.reminder_sent_at is 'When the one finish-your-inquiry reminder email was sent. Null = not sent. Set once, never cleared.';

create index if not exists partial_leads_reminder_due_idx
  on public.partial_leads (updated_at)
  where status = 'partial' and email is not null and reminder_sent_at is null;
