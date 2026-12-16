// Update the Apie "Privatumas" note before enabling KV, D1, or observability.
const FROM = "forma@papildai.fyi";
const TO = "bot6487-16-7886142-5048714-52-1259871-2587934@mail.grokbot.com";
const SUBJECT = "papildai.fyi pataisymas";
const MAX_MESSAGE = 5000;
const MAX_PAGE = 2000;

const SENT = "Pranešimas išsiųstas. Ačiū.";
const FAILED = "Pranešimo išsiųsti nepavyko. Bandykite dar kartą.";
const EMPTY = "Įrašykite pranešimą.";
const TOO_LONG = "Pranešimas per ilgas.";
const BAD_PAGE = "Puslapio adresas netinka.";
const BAD_CHECK = "Patikra nepavyko. Bandykite dar kartą.";

interface EmailBinding {
  send(message: {
    to: string;
    from: string;
    subject: string;
    text: string;
  }): Promise<{ messageId: string }>;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  TURNSTILE_SECRET_KEY?: string;
  EMAIL: EmailBinding;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/pataisymas") {
      if (request.method !== "POST") return outcome(request, false, FAILED, 405);
      return submit(request, env);
    }
    if (url.pathname.startsWith("/api/")) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

async function submit(request: Request, env: Env): Promise<Response> {
  if (!allowedRequest(request)) return outcome(request, false, FAILED, 403);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return outcome(request, false, FAILED, 400);
  }

  const message = textField(form, "pranesimas");
  if (!message) return outcome(request, false, EMPTY, 400);
  if (message.length > MAX_MESSAGE) return outcome(request, false, TOO_LONG, 400);

  const page = textField(form, "puslapis");
  const pageUrl = normalizePage(page);
  if (pageUrl === "invalid") return outcome(request, false, BAD_PAGE, 400);

  const token = textField(form, "cf-turnstile-response");
  if (!token) return outcome(request, false, BAD_CHECK, 403);

  const secret = env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return outcome(request, false, FAILED, 503);
  const verified = await verifyTurnstile(secret, token);
  if (!verified?.success) return outcome(request, false, BAD_CHECK, 403);

  const parts = [message];
  if (pageUrl) parts.push(`Puslapis: ${pageUrl}`);
  parts.push(
    `Turnstile: patikrinta (success=true, hostname=${verified.hostname}, action=${verified.action})`,
  );
  const text = parts.join("\n\n");
  try {
    await env.EMAIL.send({
      to: TO,
      from: FROM,
      subject: SUBJECT,
      text,
    });
  } catch {
    return outcome(request, false, FAILED, 502);
  }

  return outcome(request, true, SENT, 200);
}

function textField(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function normalizePage(value: string): string | null | "invalid" {
  if (!value) return null;
  if (value.length > MAX_PAGE) return "invalid";
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "invalid";
    return url.toString();
  } catch {
    return "invalid";
  }
}

interface TurnstileCheck {
  success: boolean;
  hostname: string;
  action: string;
}

async function verifyTurnstile(secret: string, token: string): Promise<TurnstileCheck | null> {
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) return null;
    const result = (await response.json()) as {
      success?: boolean;
      hostname?: unknown;
      action?: unknown;
    };
    return {
      success: result.success === true,
      hostname: oneLine(result.hostname),
      action: oneLine(result.action),
    };
  } catch {
    return null;
  }
}

function oneLine(value: unknown): string {
  return typeof value === "string" ? value.replace(/[\r\n\t]/g, " ").slice(0, 255) : "";
}

function allowedRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  if (origin) return hostAllowed(origin);
  if (referer) return hostAllowed(referer);
  return false;
}

function hostAllowed(value: string): boolean {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return (
      host === "papildai.fyi" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "preview.papildai.fyi" ||
      host.endsWith(".preview.papildai.fyi")
    );
  } catch {
    return false;
  }
}

function outcome(request: Request, ok: boolean, message: string, status: number): Response {
  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("application/json")) {
    return Response.json({ ok, klaida: ok ? undefined : message }, { status });
  }
  return new Response(htmlPage(message), {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function htmlPage(message: string): string {
  return `<!doctype html>
<html lang="lt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Pataisymai – PapildAI</title>
</head>
<body>
<p>${escapeHtml(message)}</p>
<p><a href="/apie/#pataisymai">Grįžti</a></p>
</body>
</html>`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
