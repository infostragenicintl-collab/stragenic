import { createServerFn } from "@tanstack/react-start";

import { bookingSchema, enquirySchema } from "./booking-schema";
import { insertBooking, insertEnquiry, makeReference } from "./booking.server";
import { inspectSubmission } from "./form-guard.server";

/**
 * A rejected submission is answered with the same success shape a real one gets.
 * Returning an error would teach a bot exactly which field to fix, and would
 * force the patient-facing UI to handle a case that only ever happens to
 * scripts — so a filtered submission writes nothing and reports nothing.
 */

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const guard = await inspectSubmission(data);
    if (!guard.ok) {
      console.warn(`[guard] enquiry discarded (${guard.reason})`);
      return { ok: true as const };
    }
    return insertEnquiry(data);
  });

export const submitBooking = createServerFn({ method: "POST" })
  .validator((data: unknown) => bookingSchema.parse(data))
  .handler(async ({ data }) => {
    const guard = await inspectSubmission(data);
    if (!guard.ok) {
      console.warn(`[guard] booking discarded (${guard.reason})`);
      return { ok: true as const, reference: makeReference() };
    }
    return insertBooking(data);
  });
