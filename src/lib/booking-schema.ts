import { z } from "zod";
import { guardShape } from "./form-guard";

/** Shared validation used by both the client forms and the server functions. */

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "A phone number helps us reach you quickly")
    .max(30)
    .regex(/^[+0-9()\s-]+$/, "Use digits, spaces, + or - only"),
  email: z.union([
    z.string().trim().email("That email doesn't look quite right").max(255),
    z.literal(""),
  ]),
  specialty: z.string().trim().min(1, "Please choose a specialty — or 'Not sure yet'").max(60),
  audience: z.enum(["patient", "clinician"]),
  message: z
    .string()
    .trim()
    .min(10, "A sentence or two helps us prepare the right person")
    .max(2000, "Please keep it under 2000 characters"),
  consent: z.literal(true, {
    errorMap: () => ({ message: "We need your consent to respond to this enquiry" }),
  }),
  ...guardShape,
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const visitTypes = ["in-clinic", "home-visit", "virtual"] as const;
export const timeWindows = [
  "morning (8:00 – 11:00)",
  "midday (11:00 – 14:00)",
  "afternoon (14:00 – 18:00)",
] as const;

export const bookingSchema = z.object({
  specialty: z.string().trim().min(1, "Choose the specialty you need").max(60),
  visitType: z.enum(visitTypes),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a preferred date")
    .refine((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(`${value}T00:00:00`) >= today;
    }, "Please choose today or a future date"),
  preferredWindow: z.enum(timeWindows),
  name: z.string().trim().min(2, "Please tell us your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "A phone number helps us confirm your slot")
    .max(30)
    .regex(/^[+0-9()\s-]+$/, "Use digits, spaces, + or - only"),
  email: z.union([
    z.string().trim().email("That email doesn't look quite right").max(255),
    z.literal(""),
  ]),
  referralSource: z.string().trim().max(120).optional().or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(2000, "Please keep it under 2000 characters")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "We need your consent to book and confirm this appointment" }),
  }),
  ...guardShape,
});

export type BookingInput = z.infer<typeof bookingSchema>;
