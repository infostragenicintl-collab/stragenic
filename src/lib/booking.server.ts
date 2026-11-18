import type { BookingInput, EnquiryInput } from "./booking-schema";

/** Generates the reference included with a booking request and its WhatsApp message. */
export function makeReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `SCI-${code}`;
}

export async function insertEnquiry(data: EnquiryInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("contact_enquiries").insert({
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    specialty: data.specialty,
    audience: data.audience,
    message: data.message,
    consent: data.consent,
  });
  if (error) {
    console.error("[enquiry] insert failed", error.message);
    throw new Error("We couldn't save your enquiry. Please call us instead.");
  }
  return { ok: true as const };
}

export async function insertBooking(data: BookingInput) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const reference = makeReference();
  const { error } = await supabaseAdmin.from("appointment_requests").insert({
    reference,
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    specialty: data.specialty,
    visit_type: data.visitType,
    preferred_date: data.preferredDate,
    preferred_window: data.preferredWindow,
    referral_source: data.referralSource || null,
    notes: data.notes || null,
    consent: data.consent,
  });
  if (error) {
    console.error("[booking] insert failed", error.message);
    throw new Error("We couldn't save your booking. Please call us instead.");
  }
  return { ok: true as const, reference };
}
