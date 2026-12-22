import { settings } from "../content/cms.json";
import { inquiryEndpoint, parseInquiry, trapField, type Inquiry } from "../lib/inquiry";

type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  INQUIRY_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
  INQUIRY_FROM: string;
  RESEND_API_KEY?: string;
};

const maxBodyBytes = 32 * 1024;

function reply(status: number) {
  return Response.json({ sent: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const text = await request.text();
  if (text.length > maxBodyBytes) return null;
  try {
    const body: unknown = JSON.parse(text);
    return typeof body === "object" && body !== null ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function emailText({ names, email, date, place, message }: Inquiry) {
  return [`Names: ${names}`, `Email: ${email}`, `Date: ${date}`, `Place: ${place || "Not given"}`, "", message].join("\n");
}

async function sendEmail(inquiry: Inquiry, env: Env) {
  if (!env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set");
    return false;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.INQUIRY_FROM,
      to: [settings.email],
      reply_to: inquiry.email,
      subject: `Wedding inquiry from ${inquiry.names}`,
      text: emailText(inquiry),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) console.error("Resend refused the email", response.status, await response.text());
  return response.ok;
}

async function handleInquiry(request: Request, env: Env) {
  if (request.method !== "POST") return reply(405);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403);

  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success } = await env.INQUIRY_LIMITER.limit({ key: visitor });
  if (!success) return reply(429);

  const body = await readBody(request);
  if (!body) return reply(400);
  if (body[trapField]) return reply(200);

  const inquiry = parseInquiry(body);
  if (!inquiry) return reply(400);

  const sent = await sendEmail(inquiry, env).catch((error: unknown) => {
    console.error("Could not reach Resend", error);
    return false;
  });
  return reply(sent ? 200 : 502);
}

const worker = {
  fetch(request: Request, env: Env) {
    const { pathname } = new URL(request.url);
    return pathname === inquiryEndpoint ? handleInquiry(request, env) : env.ASSETS.fetch(request);
  },
};

export default worker;
