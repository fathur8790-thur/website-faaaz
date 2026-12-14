import { NextResponse } from "next/server";
import {
  MailerConfigError,
  isValidEmail,
  renderNotificationHtml,
  sendNotificationEmail,
} from "@/lib/mailer";
import { guardFormRequest, parseJsonBodySafe } from "@/lib/requestGuard";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  honeypot?: unknown;
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const guardError = guardFormRequest(request, "contact");
  if (guardError) return guardError;

  const parsed = await parseJsonBodySafe<ContactPayload>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  // Silently accept bot submissions caught by hidden honeypot field
  if (asTrimmedString(body.honeypot).length > 0) {
    return NextResponse.json({ ok: true, status: "ignored" }, { status: 200 });
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const subject = asTrimmedString(body.subject) || "Konsultasi Paket Wisata";
  const message = asTrimmedString(body.message);

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Nama lengkap wajib diisi (2 hingga 120 karakter)." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Format alamat email tidak valid." },
      { status: 400 }
    );
  }

  if (subject.length < 2 || subject.length > 140) {
    return NextResponse.json(
      { ok: false, error: "Topik pesan tidak valid." },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Pesan wajib diisi minimal 5 karakter." },
      { status: 400 }
    );
  }

  const emailSubject = `[Faaz Wisata Kontak] ${subject} - ${name}`;
  const html = renderNotificationHtml({
    eyebrow: "Pesan Baru • Halaman Kontak",
    title: subject,
    rows: [
      { label: "Nama Pengirim", value: name },
      { label: "Email", value: email },
      { label: "Topik", value: subject },
    ],
    bodyLabel: "Isi Pesan",
    bodyText: message,
  });

  const text = [
    "Pesan Baru dari Halaman Kontak Faaz Wisata",
    `Nama: ${name}`,
    `Email: ${email}`,
    `Topik: ${subject}`,
    "",
    "Pesan:",
    message,
  ].join("\n");

  try {
    await sendNotificationEmail({
      subject: emailSubject,
      replyTo: email,
      html,
      text,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    if (err instanceof MailerConfigError) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          error:
            "Inbox email server belum aktif. Silakan teruskan pesan melalui WhatsApp.",
        },
        { status: 503 }
      );
    }

    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_SEND_FAILED",
        error:
          "Gagal mengirim email saat ini. Silakan teruskan pesan melalui WhatsApp.",
      },
      { status: 500 }
    );
  }
}
