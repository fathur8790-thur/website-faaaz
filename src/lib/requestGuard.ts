import { NextResponse } from "next/server";

const MAX_FORM_BODY_BYTES = 16_384; // 16 KB
const DEFAULT_MAX_REQUESTS = 5;
const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const rateBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function validateSameOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) return true;

  const hostHeader = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    ?.trim()
    .toLowerCase();

  if (!hostHeader) return false;

  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    return originHost === hostHeader;
  } catch {
    return false;
  }
}

export function checkRateLimit(
  request: Request,
  options: {
    keyPrefix: string;
    maxRequests?: number;
    windowMs?: number;
  }
): { allowed: boolean; retryAfterSeconds: number } {
  const maxRequests = options.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const now = Date.now();
  const cutoff = now - windowMs;

  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, fresh);
      }
    }
  }

  const bucketKey = `${options.keyPrefix}:${getClientIp(request)}`;
  const existing = rateBuckets.get(bucketKey) ?? [];
  const recent = existing.filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    rateBuckets.set(bucketKey, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  rateBuckets.set(bucketKey, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function guardFormRequest(
  request: Request,
  keyPrefix: string
): NextResponse | null {
  if (!validateSameOrigin(request)) {
    return NextResponse.json(
      {
        ok: false,
        code: "FORBIDDEN_ORIGIN",
        error: "Permintaan tidak diizinkan dari sumber ini.",
      },
      { status: 403 }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const bytes = Number(contentLengthHeader);
    if (Number.isFinite(bytes) && bytes > MAX_FORM_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Ukuran data formulir terlalu besar.",
        },
        { status: 413 }
      );
    }
  }

  const { allowed, retryAfterSeconds } = checkRateLimit(request, { keyPrefix });
  if (!allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error:
          "Terlalu banyak pengiriman dalam waktu singkat. Silakan tunggu beberapa menit atau langsung hubungi WhatsApp Admin.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSeconds),
        },
      }
    );
  }

  return null;
}

export async function parseJsonBodySafe<T>(
  request: Request,
  maxBytes = MAX_FORM_BODY_BYTES
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Format data permintaan tidak valid." },
        { status: 400 }
      ),
    };
  }

  if (Buffer.byteLength(raw, "utf8") > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Ukuran data formulir terlalu besar.",
        },
        { status: 413 }
      ),
    };
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {
        ok: false,
        response: NextResponse.json(
          { ok: false, error: "Format data permintaan tidak valid." },
          { status: 400 }
        ),
      };
    }
    return { ok: true, data: parsed as T };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Format data permintaan tidak valid." },
        { status: 400 }
      ),
    };
  }
}
