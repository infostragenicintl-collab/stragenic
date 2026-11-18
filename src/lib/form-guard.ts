import { z } from "zod";

/**
 * Anti-abuse guard for the two public write endpoints (enquiry + appointment).
 *
 * Until now both server functions were reachable by anyone holding the URL with
 * no check whatsoever, so a scripted loop would have filled the database and the
 * clinic's WhatsApp line with spam — on a site that collects names, phone numbers
 * and clinical notes, that is a data-protection problem as much as an operational
 * one.
 *
 * Three layers, in ascending cost to an attacker:
 *   1. honeypot  — a text input that is in the DOM but never visible to a human
 *   2. timing    — the form stamps when it mounted; a sub-3-second fill is a bot
 *   3. throttle  — a per-visitor budget, keyed on a salted hash, not the raw IP
 *
 * This file is imported by the client forms, so it must stay free of server-only
 * imports. The request-scoped throttle lives in `form-guard.server.ts`.
 */

/** Shortest plausible time for a person to see the form and submit it. */
export const MIN_FILL_MS = 3000;

/** Shared shape mixed into every public form schema. */
export const guardShape = {
  /** Honeypot. Present in the DOM, absent from the visible layout. */
  company: z.string().trim().max(0).optional(),
  /** `Date.now()` captured when the form mounted. */
  startedAt: z.coerce.number().int().nonnegative().optional(),
};

export type GuardFields = { company?: string | undefined; startedAt?: number | undefined };

/**
 * The two checks that need no request context. Returns `null` when the
 * submission looks human.
 *
 * The timing layer is deliberately advisory, not a boundary: `startedAt` is the
 * visitor's own clock, so a device running ahead of the server reports a
 * negative elapsed time. That case is skipped rather than rejected — losing a
 * real patient's booking to someone's wrong laptop clock is worse than letting a
 * determined bot past a check it could fake anyway.
 */
export const looksAutomated = (input: GuardFields): "honeypot" | "too-fast" | null => {
  if (input.company) return "honeypot";
  if (typeof input.startedAt === "number") {
    const elapsed = Date.now() - input.startedAt;
    if (elapsed >= 0 && elapsed < MIN_FILL_MS) return "too-fast";
  }
  return null;
};
