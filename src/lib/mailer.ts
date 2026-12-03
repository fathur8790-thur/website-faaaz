import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";

export class MailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailerConfigError";
  }
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[\s\-+()]/g, "");
}

export function isValidPhone(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  return /^\d{9,15}$/.test(digits);
}

export interface EmailRow {
  label: string;
  value: string;
}

/**
 * Render clean HTML table layout for admin notification emails.
 */
export function renderNotificationHtml(options: {
  eyebrow: string;
  title: string;
  rows: EmailRow[];
  bodyLabel?: string;
  bodyText?: string;
}): string {
  const { eyebrow, title, rows, bodyLabel, bodyText } = options;

  const rowHtml = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e4e2da;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#526462;width:170px;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #e4e2da;font-size:14px;color:#0f1f1e;vertical-align:top;">
          ${escapeHtml(row.value)}
        </td>
      </tr>`
    )
    .join("");

  const bodyBlock =
    bodyText && bodyText.trim()
      ? `
      <div style="margin-top:20px;padding:16px;border-radius:12px;background:#f7f5ee;border:1px solid #e4e2da;">
        <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#526462;">
          ${escapeHtml(bodyLabel ?? "Pesan")}
        </p>
        <p style="margin:0;font-size:14px;line-height:1.65;color:#0f1f1e;white-space:pre-wrap;">${escapeHtml(bodyText.trim())}</p>
      </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f3f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f1f1e;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e4e2da;border-radius:18px;overflow:hidden;">
    <div style="background:#0f2927;padding:24px 28px;color:#faf6ec;">
      <p style="margin:0 0 6px 0;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#d9845b;">
        ${escapeHtml(eyebrow)}
      </p>
      <h1 style="margin:0;font-size:22px;line-height:1.25;font-weight:700;color:#faf6ec;">
        ${escapeHtml(title)}
      </h1>
    </div>
    <div style="padding:24px 28px;">
      <table style="width:100%;border-collapse:collapse;">
        ${rowHtml}
      </table>
      ${bodyBlock}
      <p style="margin:24px 0 0 0;font-size:12px;color:#6c7b79;">
        Dikirim otomatis dari website ${escapeHtml(SITE_CONFIG.legalName)}.
      </p>
    </div>
  </div>
</body>
</html>`;
}

export interface SendNotificationParams {
  subject: string;
  replyTo?: string;
  html: string;
  text: string;
}

/**
 * Send notification email to CONTACT_TO_EMAIL using either Resend API or SMTP (Nodemailer).
 */
export async function sendNotificationEmail({
  subject,
  replyTo,
  html,
  text,
}: SendNotificationParams): Promise<{ provider: "resend" | "smtp" }> {
  const toEmail = (process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email).trim();
  const safeReplyTo = replyTo && isValidEmail(replyTo) ? replyTo.trim() : undefined;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      `${SITE_CONFIG.name} <onboarding@resend.dev>`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        html,
        text,
        ...(safeReplyTo ? { reply_to: safeReplyTo } : {}),
      }),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(
        `Resend API error (${response.status}): ${errBody || response.statusText}`
      );
    }

    return { provider: "resend" };
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || "465");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"${SITE_CONFIG.name}" <${smtpUser}>`,
      to: toEmail,
      subject,
      text,
      html,
      ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
    });

    return { provider: "smtp" };
  }

  throw new MailerConfigError(
    "Layanan email belum dikonfigurasi. Tambahkan RESEND_API_KEY atau kredensial SMTP pada environment variables."
  );
}
