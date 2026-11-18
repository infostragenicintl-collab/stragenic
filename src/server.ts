import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

/**
 * Baseline response hardening.
 *
 * The deployed Worker previously sent no security headers at all, on a site that
 * collects names, phone numbers and medical context through two public forms.
 * Nitro's `_headers` only ever marked hashed assets immutable, so this is the
 * one place that can cover every SSR document.
 *
 * script-src needs 'unsafe-inline': TanStack Start serialises loader data into
 * inline <script> blocks, and the reveal guard in __root is inline too.
 *
 * On localhost the policy is emitted as Report-Only and HSTS is dropped, so
 * Vite's HMR socket and the dev overlay stay working while production is strict.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  // Tailwind emits no inline styles, but Radix does (positioning, masks),
  // and the Google Fonts stylesheet is pulled in by an external @import.
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://fonts.gstatic.com https://www.google.com",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://lovable.dev",
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

function securityHeaders(local: boolean): Record<string, string> {
  return {
    [local ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy"]: CSP,
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
    ...(local ? {} : { "Strict-Transport-Security": "max-age=31536000; includeSubDomains" }),
  };
}

function withSecurityHeaders(response: Response, host: string): Response {
  const local = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  for (const [name, value] of Object.entries(securityHeaders(local))) {
    if (!response.headers.has(name)) response.headers.set(name, value);
  }
  response.headers.delete("x-powered-by");
  return response;
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(
        await normalizeCatastrophicSsrResponse(response),
        request.headers.get("host") ?? "",
      );
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        request.headers.get("host") ?? "",
      );
    }
  },
};
