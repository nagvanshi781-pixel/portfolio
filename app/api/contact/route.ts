import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email to Prince
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || "soniprince1408@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject || "New message"} — from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0c14; color: #e8edf5; padding: 40px; border-radius: 12px; border: 1px solid #1e2535;">
          <div style="text-align:center; margin-bottom: 32px;">
            <h1 style="font-size: 48px; font-weight: 900; color: #00d2ff; letter-spacing: 4px; margin: 0;">PS</h1>
            <p style="color: #6b7a96; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; margin-top: 8px;">Portfolio — New Contact Message</p>
          </div>
          <div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.2); border-radius: 8px; padding: 24px; margin-bottom: 24px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #6b7a96; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 80px;">From</td><td style="padding: 8px 0; color: #e8edf5; font-weight: 600;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #6b7a96; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td><td style="padding: 8px 0; color: #00d2ff;">${email}</td></tr>
              <tr><td style="padding: 8px 0; color: #6b7a96; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Subject</td><td style="padding: 8px 0; color: #e8edf5;">${subject || "—"}</td></tr>
            </table>
          </div>
          <div style="background: rgba(255,255,255,0.03); border-radius: 8px; padding: 24px; line-height: 1.8; color: #c5cde0;">
            ${message.replace(/\n/g, "<br/>")}
          </div>
          <p style="margin-top: 24px; font-size: 11px; color: #3a4258; text-align: center; letter-spacing: 1px;">Sent via princesoni.dev portfolio contact form</p>
        </div>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Prince Soni" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thanks for reaching out — Prince Soni",
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0a0c14; color: #e8edf5; padding: 40px; border-radius: 12px; border: 1px solid #1e2535;">
          <h1 style="font-size: 48px; font-weight: 900; color: #00d2ff; letter-spacing: 4px; margin: 0 0 8px;">PS</h1>
          <p style="color: #e8edf5; font-size: 18px; font-weight: 600; margin: 0 0 24px;">Hey ${name}, thanks for your message!</p>
          <p style="color: #a0aec0; line-height: 1.8;">I've received your message and will get back to you within 24–48 hours. Looking forward to connecting!</p>
          <div style="margin: 32px 0; padding: 20px; background: rgba(0,210,255,0.06); border-left: 3px solid #00d2ff; border-radius: 4px;">
            <p style="margin: 0; color: #6b7a96; font-size: 13px; line-height: 1.7;">
              <strong style="color: #e8edf5;">Prince Soni</strong><br/>
              Data Analyst · Power BI · SQL · Python<br/>
              📧 soniprince1408@gmail.com · 📱 +91-9407408575<br/>
              🔗 linkedin.com/in/princesoni781
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
