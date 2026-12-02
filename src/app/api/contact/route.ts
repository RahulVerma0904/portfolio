import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const gmailUser =
      process.env.GMAIL_USER?.trim() || portfolioData.contact.email;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();

    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet. Add GMAIL_APP_PASSWORD to .env.local (or Vercel Environment Variables) and restart.",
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

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: portfolioData.contact.email,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #061326; color: #f8fafc; border-radius: 12px; border: 1px solid #1e3a63;">
          <h2 style="margin-top: 0; color: #2dd4bf;">New Portfolio Contact Message</h2>
          <p style="margin: 8px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #3b82f6;">${safeEmail}</a></p>
          <div style="margin-top: 16px; padding: 16px; background: #0b1d38; border-radius: 8px; border-left: 3px solid #fbbf24;">
            <p style="margin: 0; line-height: 1.6;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try emailing directly." },
      { status: 500 }
    );
  }
}
