import { looksAutomated, type GuardFields } from "./form-guard";

/**
 * Server half of the form guard: the per-visitor throttle.
 *
 * Best-effort by design. The counter lives in one isolate's memory, so a scale-up
 * or a cold start resets it — it is friction, not a firewall. The durable version
 * belongs in a Cloudflare rate-limit rule or a Durable Object; see the audit
 * report. Until then this runs *after* the honeypot and timing checks, which are
 * what actually stop the ordinary scripted submission.
 */

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 8;
const MAX_TRACKED_VISITORS = 5_000;

/** Rotation limit reached — or the honeypot/timing check tripped. */
export type GuardReason = "honeypot" | "too-fast" | "rate-limited";

// Regenerated per isolate: the key never leaves memory, and the raw IP is never
// stored or logged.
const SALT = crypto.randomUUID();
const budget = new Map<string, number[]>();

export async function inspectSubmission(
  input: GuardFields,
): Promise<{ ok: true } | { ok: false; reason: GuardReason }> {
  const automated = looksAutomated(input);
  if (automated) return { ok: false, reason: automated };

  const key = await visitorKey();
  if (!key) return { ok: true };

  const now = Date.now();
  const recent = (budget.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  if (budget.size > MAX_TRACKED_VISITORS) evict(now);

  if (recent.length >= MAX_PER_WINDOW) {
    budget.set(key, recent);
    return { ok: false, reason: "rate-limited" };
  }

  recent.push(now);
  budget.set(key, recent);
  return { ok: true };
}

function evict(now: number) {
  for (const [key, times] of budget) {
    const last = times[times.length - 1];
    if (last === undefined || now - last > WINDOW_MS) budget.delete(key);
  }
}

async function visitorKey(): Promise<string | undefined> {
  // Dynamic import keeps the request-context module out of the client bundle.
  const { getRequestIP } = await import("@tanstack/react-start/server");
  const ip = getRequestIP({ xForwardedFor: true });
  if (!ip) return undefined;

  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${SALT}:${ip}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
