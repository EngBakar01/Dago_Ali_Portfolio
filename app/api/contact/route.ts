
import { NextRequest, NextResponse } from "next/server";

const subjects = [
  "Academic Collaboration",
  "Research Enquiry",
  "Speaking Invitation",
  "General Enquiry",
];

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const site = process.env.SITE_URL;

  if (!site || origin !== new URL(site).origin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    Number(request.headers.get("content-length") || 0) > 12000
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  let data: Record<string, unknown>;

  try {
    const body = await request.text();
    if (body.length > 12000) throw new Error("Too large");

    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid body");
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, email, subject, message, website } = data;

  const valid =
    Object.keys(data).every((key) =>
      ["name", "email", "subject", "message", "website"].includes(key)
    ) &&
    typeof name === "string" &&
    name.trim().length >= 2 &&
    name.trim().length <= 100 &&
    typeof email === "string" &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    typeof subject === "string" &&
    subjects.includes(subject) &&
    typeof message === "string" &&
    message.trim().length >= 10 &&
    message.length <= 5000 &&
    (website === undefined || typeof website === "string");

  if (!valid || (typeof website === "string" && website.trim())) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !from) {
    return NextResponse.json(
      { error: "Service unavailable" },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["dago@just.edu.so"],
        reply_to: email,
        subject: `Portfolio Enquiry: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Message could not be sent" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Message could not be sent" },
      { status: 502 }
    );
  }
}
