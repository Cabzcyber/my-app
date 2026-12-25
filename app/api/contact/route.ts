import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactMessageSchema } from "@/lib/contactSchema";
import { PROFILE } from "@/data/portfolio";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const rawBody: unknown = await request.json();
    const parsed = contactMessageSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message ?? "Invalid form input.",
          code: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const gmailUser = process.env.GMAIL_USER || PROFILE.email;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          error:
            "Direct Gmail sending needs GMAIL_APP_PASSWORD in .env.local. You can still send via Gmail Web below.",
          code: "MISSING_SMTP_CONFIG",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family: Georgia, serif; color: #3B2D24; background: #FAF3DF; padding: 24px; border: 1px solid #A78B71; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #3B2D24;">New Portfolio Inquiry</h2>
          <p style="margin: 0 0 6px; font-size: 14px;"><strong>From:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 16px; font-size: 14px;"><strong>Reply-To:</strong> ${escapeHtml(email)}</p>
          <div style="padding: 14px; background: #F6EBCE; border-radius: 8px; white-space: pre-wrap; font-family: sans-serif; font-size: 14px; line-height: 1.6;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to send portfolio contact email:", err);
    return NextResponse.json(
      {
        error: "Unable to send your message right now. Please try Gmail Web or copy my email.",
        code: "SEND_FAILED",
      },
      { status: 500 }
    );
  }
}
