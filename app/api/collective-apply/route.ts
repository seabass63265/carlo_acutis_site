import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_MAX_LENGTH = 300;
const ANSWER_MAX_LENGTH = 3000;

type Values = {
  ageGroup: "14-17" | "18-24";
  firstName: string;
  email: string;
  parentName?: string;
  parentEmail?: string;
  location?: string;
  answer: string;
};

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function buildNotificationBody(v: Values): string {
  const lines = [
    "New Originals Collective application",
    "",
    `Age group: ${v.ageGroup === "14-17" ? "14–17 (Teen portal)" : "18–24 (18+ portal)"}`,
    `First name: ${v.firstName}`,
    `Email: ${v.email}`,
  ];
  if (v.ageGroup === "14-17") {
    lines.push(`Guardian name: ${v.parentName}`);
    lines.push(`Guardian email: ${v.parentEmail}`);
  } else {
    lines.push(`Status: ${v.location}`);
  }
  lines.push("", "What would you build, change, or fix online?", v.answer);
  return lines.join("\n");
}

export async function POST(request: NextRequest) {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot: hidden from real users, so only bots fill it in.
  if (typeof raw.company === "string" && raw.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const ageGroup = raw.ageGroup === "14-17" ? "14-17" : raw.ageGroup === "18-24" ? "18-24" : null;
  if (!ageGroup) {
    return NextResponse.json({ error: "A valid age group is required" }, { status: 400 });
  }

  const values: Values = {
    ageGroup,
    firstName: clean(raw.firstName, FIELD_MAX_LENGTH),
    email: clean(raw.email, FIELD_MAX_LENGTH),
    answer: clean(raw.answer, ANSWER_MAX_LENGTH),
  };

  if (ageGroup === "14-17") {
    values.parentName = clean(raw.parentName, FIELD_MAX_LENGTH);
    values.parentEmail = clean(raw.parentEmail, FIELD_MAX_LENGTH);
    if (!values.parentName || !values.parentEmail || !EMAIL_PATTERN.test(values.parentEmail)) {
      return NextResponse.json(
        { error: "A guardian's name and valid email are required for applicants under 18" },
        { status: 400 },
      );
    }
  } else {
    values.location = clean(raw.location, FIELD_MAX_LENGTH);
    if (!values.location) {
      return NextResponse.json({ error: "Please tell us where you are right now" }, { status: 400 });
    }
  }

  if (!values.firstName || !values.email || !EMAIL_PATTERN.test(values.email) || !values.answer) {
    return NextResponse.json(
      { error: "First name, a valid email, and an answer are required" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Collective application form is missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json({ error: "Failed to deliver application" }, { status: 502 });
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM_EMAIL || "Friends of St. Carlo Acutis <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: values.email,
    subject: `New Originals Collective application from ${values.firstName}`,
    text: buildNotificationBody(values),
  });

  if (error) {
    console.error("Failed to send Collective application notification email:", error.message);
    return NextResponse.json({ error: "Failed to deliver application" }, { status: 502 });
  }

  // Confirmation to the applicant is best-effort: the notification above is what matters.
  const { error: confirmError } = await resend.emails.send({
    from,
    to: values.email,
    subject: "We got your application — The Originals Collective",
    text: [
      `Hi ${values.firstName},`,
      "",
      "Thanks for applying to The Originals Collective. We'll be in touch soon with next steps — a short, friendly video call, not a job interview.",
      "",
      "God bless,",
      "Friends of St. Carlo Acutis",
    ].join("\n"),
  });
  if (confirmError) {
    console.error("Failed to send Collective application confirmation email:", confirmError.message);
  }

  return NextResponse.json({ ok: true });
}
