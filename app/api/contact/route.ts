import { NextRequest, NextResponse } from "next/server";
import { brand } from "@/lib/brand";
import { contactInterests } from "@/lib/contact";

export const runtime = "nodejs";

const MAX_NAME = 120;
const MAX_MESSAGE = 2000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_SENDS = 5;
const GRAPH_SCOPE = "https://graph.microsoft.com/.default";

const hits = new Map<string, number[]>();

const failure = (status: number, reason?: string) =>
  NextResponse.json(reason ? { ok: false, reason } : { ok: false }, { status });

function envValue(name: string): string {
  return process.env[name]?.trim() ?? "";
}

function redact(detail: string, secret: string): string {
  const cleaned = secret ? detail.split(secret).join("[redacted]") : detail;
  return cleaned.replace(/\s+/g, " ").trim().slice(0, 240) || "send_failed";
}

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_SENDS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function singleLine(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
  if (!cleaned || cleaned.length > max) return null;
  return cleaned;
}

function messageText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (!cleaned || cleaned.length > MAX_MESSAGE) return null;
  return cleaned;
}

function workEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim();
  if (email.length > 254 || /[\r\n]/.test(email)) return null;
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(email)) {
    return null;
  }
  return email;
}

async function graphToken(tenantId: string, clientId: string, clientSecret: string): Promise<string> {
  const response = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      scope: GRAPH_SCOPE,
      grant_type: "client_credentials",
    }),
  });

  const payload = (await response.json().catch(() => null)) as { access_token?: string; error?: string; error_description?: string } | null;
  if (!response.ok || !payload?.access_token) {
    const detail = redact([response.status, payload?.error, payload?.error_description].filter(Boolean).join(" "), clientSecret);
    throw new Error(detail);
  }
  return payload.access_token;
}

async function sendIntroduction(input: {
  token: string;
  sender: string;
  secret: string;
  name: string;
  email: string;
  interest: string;
  message: string;
}): Promise<void> {
  const response = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(input.sender)}/sendMail`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      saveToSentItems: true,
      message: {
        subject: `New Business Enquiry - Enviseer — ${input.interest}`,
        body: {
          contentType: "Text",
          content: [
            "A visitor sent an introduction from the Enviseer website.",
            "",
            `Name: ${input.name}`,
            `Email: ${input.email}`,
            `Interest: ${input.interest}`,
            "",
            "Ambition or challenge:",
            input.message,
          ].join("\n"),
        },
        toRecipients: [{ emailAddress: { address: brand.email } }],
        replyTo: [{ emailAddress: { address: input.email, name: input.name } }],
        internetMessageHeaders: [{ name: "X-Enviseer-Form", value: "contact" }],
      },
    }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(redact(`${response.status} ${text}`, input.secret));
  }
}

export async function POST(request: NextRequest) {
  if (rateLimited(clientIp(request))) return failure(429);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return failure(400);
  }

  if (!body || typeof body !== "object") return failure(400);
  const fields = body as Record<string, unknown>;
  const name = singleLine(fields.name, MAX_NAME);
  const email = workEmail(fields.email);
  const interest = singleLine(fields.interest, 80);
  const message = messageText(fields.message);

  if (!name || !email || !interest || !message) return failure(400);
  if (!contactInterests.includes(interest as (typeof contactInterests)[number])) return failure(400);

  const tenantId = envValue("GRAPH_TENANT_ID");
  const clientId = envValue("GRAPH_CLIENT_ID");
  const clientSecret = envValue("GRAPH_CLIENT_SECRET");
  const sender = envValue("GRAPH_SENDER");
  if (!tenantId || !clientId || !clientSecret || !workEmail(sender) || !sender.endsWith("@enviseer.com")) {
    return failure(503, "not_configured");
  }

  try {
    const token = await graphToken(tenantId, clientId, clientSecret);
    await sendIntroduction({ token, sender, secret: clientSecret, name, email, interest, message });
  } catch (error) {
    const detail = error instanceof Error ? redact(error.message, clientSecret) : "send_failed";
    console.error("contact send failed", detail);
    return failure(503);
  }

  return NextResponse.json({ ok: true });
}
