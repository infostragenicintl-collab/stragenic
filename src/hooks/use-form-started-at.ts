import { useState } from "react";

/**
 * Timestamp taken once when the form component mounts, and never updated after.
 * The server guard (`src/lib/form-guard.ts`) compares it against its own clock to
 * spot a form that was filled faster than a person could: the point is how long
 * the form has been on screen, not when the last keystroke landed.
 */
export function useFormStartedAt() {
  const [startedAt] = useState(() => Date.now());
  return startedAt;
}
