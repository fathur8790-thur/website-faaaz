import { NextResponse } from "next/server";
import {
  MailerConfigError,
  isValidEmail,
  isValidPhone,
  renderNotificationHtml,
  sendNotificationEmail,
} from "@/lib/mailer";
import { guardFormRequest, parseJsonBodySafe } from "@/lib/requestGuard";

interface BookingPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  selectedPackage?: unknown;
  selectedDestinations?: unknown;
  participants?: unknown;
  departureDate?: unknown;
  returnDate?: unknown;
  notes?: unknown;
  honeypot?: unknown;
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const guardError = guardFormRequest(request, "booking");
  if (guardError) return guardError;

  const parsed = await parseJsonBodySafe<BookingPayload>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  // Silently accept bot submissions caught by hidden honeypot field
  if (asTrimmedString(body.honeypot).length > 0) {
    return NextResponse.json({ ok: true, status: "ignored" }, { status: 200 });
  }

  const fullName = asTrimmedString(body.fullName);
  const phone = asTrimmedString(body.phone);
  const email = asTrimmedString(body.email);
  const selectedPackage = asTrimmedString(body.selectedPackage);
  const participants = asTrimmedString(body.participants) || "Belum ditentukan";
  const departureDate = asTrimmedString(body.departureDate);
  const returnDate = asTrimmedString(body.returnDate);
  const notes = asTrimmedString(body.notes);

  const selectedDestinations = Array.isArray(body.selectedDestinations)
    ? body.selectedDestinations
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Nama lengkap wajib diisi (2 hingga 120 karakter)." },
      { status: 400 }
    );
  }

  if (!isValidPhone(phone)) {
    return NextResponse.json(
      { ok: false, error: "Nomor WhatsApp/HP harus terdiri dari 9 sampai 15 digit angka." },
      { status: 400 }
    );
  }

  if (email && !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Format alamat email tidak valid." },
      { status: 400 }
    );
  }

  if (!selectedPackage) {
    return NextResponse.json(
      { ok: false, error: "Silakan pilih jenis paket tour." },
      { status: 400 }
    );
  }

  if (selectedDestinations.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Pilih minimal 1 destinasi wisata yang ingin dituju." },
      { status: 400 }
    );
  }

  if (departureDate && returnDate && returnDate < departureDate) {
    return NextResponse.json(
      {
        ok: false,
        error: "Tanggal kepulangan tidak boleh lebih awal dari keberangkatan.",
      },
      { status: 400 }
    );
  }

  if (notes.length > 2000) {
    return NextResponse.json(
      { ok: false, error: "Catatan tambahan maksimal 2000 karakter." },
      { status: 400 }
    );
  }

  const destinationSummary = selectedDestinations.join(", ");
  const dateSummary = departureDate
    ? `${departureDate}${returnDate ? ` s.d. ${returnDate}` : ""}`
    : "Fleksibel";

  const emailSubject = `[Faaz Wisata Trip] ${selectedPackage} - ${fullName}`;
  const html = renderNotificationHtml({
    eyebrow: "Permintaan Trip Baru • Trip Planner",
    title: `${selectedPackage} (${destinationSummary})`,
    rows: [
      { label: "Nama Pemesan", value: fullName },
      { label: "No. WhatsApp", value: phone },
      { label: "Email", value: email || "Tidak dicantumkan" },
      { label: "Format Paket", value: selectedPackage },
      { label: "Destinasi", value: destinationSummary },
      { label: "Estimasi Peserta", value: participants },
      { label: "Rencana Tanggal", value: dateSummary },
    ],
    bodyLabel: "Catatan Tambahan",
    bodyText: notes,
  });

  const text = [
    "Permintaan Rencana Trip Baru - Faaz Wisata",
    `Nama: ${fullName}`,
    `No. WhatsApp: ${phone}`,
    `Email: ${email || "-"}`,
    `Format Paket: ${selectedPackage}`,
    `Destinasi: ${destinationSummary}`,
    `Estimasi Peserta: ${participants}`,
    `Rencana Tanggal: ${dateSummary}`,
    notes ? `\nCatatan:\n${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await sendNotificationEmail({
      subject: emailSubject,
      replyTo: email || undefined,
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
            "Inbox email server belum aktif. Silakan kirim rencana trip melalui WhatsApp.",
        },
        { status: 503 }
      );
    }

    console.error("Failed to send booking email:", err);
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_SEND_FAILED",
        error:
          "Gagal mengirim email saat ini. Silakan kirim rencana trip melalui WhatsApp.",
      },
      { status: 500 }
    );
  }
}
