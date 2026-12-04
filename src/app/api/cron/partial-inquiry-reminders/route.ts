import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { runPartialReminders } from "@/lib/partial-reminder-emails";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

// Called daily by the Vercel cron in vercel.json: sends the one
// finish-your-inquiry reminder to partial inquiries that have an email and
// have been quiet for 24 hours. Same CRON_SECRET guard as the other crons.
// Until supabase/partial-leads-reminder.sql is applied, this reports
// available=false and sends nothing.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization") || "";
  const expected = `Bearer ${secret}`;
  if (!secret || Buffer.byteLength(authorization) !== Buffer.byteLength(expected)
    || !timingSafeEqual(Buffer.from(authorization), Buffer.from(expected))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  try {
    return NextResponse.json(await runPartialReminders());
  } catch (error) {
    console.error("Partial inquiry reminders failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Partial inquiry reminders failed." }, { status: 502 });
  }
}
