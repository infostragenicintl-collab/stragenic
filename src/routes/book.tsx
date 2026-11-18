import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { GuardFields } from "@/components/site/guard-fields";
import { useFormStartedAt } from "@/hooks/use-form-started-at";
import { SectionHeading } from "@/components/site/section-heading";
import { SubmissionFailure } from "@/components/site/submission-failure";
import { bookingSchema, timeWindows, type BookingInput } from "@/lib/booking-schema";
import { submitBooking } from "@/lib/booking.functions";
import { services, site } from "@/lib/site";
import { seoMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "Book an Appointment";
const description =
  "Request an appointment with a Stragenic specialist in three short steps — choose your specialty, pick a preferred time, and get a written confirmation reference.";

export const Route = createFileRoute("/book")({
  head: () => ({
    ...seoMeta({ title, description, path: "/book" }),
  }),
  component: BookPage,
});

const inputClass =
  "w-full rounded-xl border-2 border-ink bg-card px-4 py-3 text-base text-ink placeholder:text-muted-foreground/60 transition-shadow focus-visible:shadow-brutal-sm";
const labelClass =
  "mb-2 block font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink";

const visitOptions = [
  {
    value: "in-clinic",
    label: "In clinic — Kampala",
    desc: "Full assessment with access to our gym and equipment.",
  },
  {
    value: "home-visit",
    label: "Home visit",
    desc: `For limited mobility, senior and palliative care across greater ${site.city}.`,
  },
  {
    value: "virtual",
    label: "Virtual review",
    desc: "Follow-ups, second opinions and progress checks by video.",
  },
] as const;

const stepFields: Array<Array<keyof BookingInput>> = [
  ["specialty", "visitType"],
  ["preferredDate", "preferredWindow"],
  ["name", "phone", "email", "referralSource", "notes", "consent"],
];

/**
 * Drafts the WhatsApp message the patient reviews and sends themselves. Kept out
 * of the component so the receipt screen can rebuild the same text from the
 * submitted values without re-running the submit handler.
 */
function whatsappHref(data: BookingInput, reference: string) {
  const specialty = services.find((s) => s.slug === data.specialty)?.name ?? data.specialty;
  const visit = visitOptions.find((o) => o.value === data.visitType)?.label ?? data.visitType;
  const message = [
    "Hello Stragenic, I would like to request an appointment.",
    `Reference: ${reference}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Specialty: ${specialty}`,
    `Visit type: ${visit}`,
    `Preferred date: ${data.preferredDate}`,
    `Preferred time: ${data.preferredWindow}`,
    data.referralSource ? `Referred by: ${data.referralSource}` : null,
    data.notes ? `Notes: ${data.notes}` : null,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n");

  const url = new URL(site.whatsapp);
  url.searchParams.set("text", message);
  return url.toString();
}

const stepLabels = ["Your need", "Preferred time", "Your details"];

function FieldError({ id, message }: { id: string; message?: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-destructive">
      {message}
    </p>
  );
}

function BookPage() {
  const [step, setStep] = useState(0);
  const [failure, setFailure] = useState<string | null>(null);
  // Set once the request is safely written: the reference, plus the drafted
  // WhatsApp link the patient now chooses to open.
  const [receipt, setReceipt] = useState<{ data: BookingInput; reference: string } | null>(null);
  const startedAt = useFormStartedAt();
  const send = useServerFn(submitBooking);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    defaultValues: {
      specialty: "",
      visitType: "in-clinic",
      preferredDate: "",
      preferredWindow: timeWindows[0],
      name: "",
      phone: "",
      email: "",
      referralSource: "",
      notes: "",
    },
  });

  const today = new Date().toISOString().slice(0, 10);

  const next = async () => {
    const valid = await trigger(stepFields[step]!, { shouldFocus: true });
    if (valid) setStep((s) => Math.min(s + 1, stepFields.length - 1));
  };

  const onSubmit = async (data: BookingInput) => {
    try {
      const { reference } = await send({ data });
      setFailure(null);
      setReceipt({ data, reference });
      window.scrollTo({ top: 0 });
    } catch (error) {
      // Previously this only raised a toast and the visit was left with no
      // explanation and no way forward. The form keeps its values, the reason is
      // on screen, and the three alternative routes to the clinic are next to it.
      setFailure(
        error instanceof Error && error.message.trim() !== ""
          ? error.message
          : `We couldn't submit your request just now. Please call us on ${site.phone}.`,
      );
    }
  };

  if (receipt) {
    return (
      <>
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
          <Breadcrumbs items={[{ label: "Book an Appointment", to: "/book" }]} />
        </section>
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <div className="brutal-card bg-card p-7 sm:p-10" role="status">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-primary/10">
              <CheckCircle2 className="h-7 w-7 text-primary" aria-hidden />
            </span>
            <h1 className="display-2 mt-6 text-ink">Request saved.</h1>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-muted-foreground">
              Keep this reference — it is how a coordinator recognises your request when we call you
              back.
            </p>
            <p className="mt-5 inline-block rounded-xl border-2 border-dashed border-ink bg-sand px-5 py-3 font-mono text-xl tracking-[0.08em] text-ink">
              {receipt.reference}
            </p>

            <div className="mt-8 border-t-2 border-ink pt-6">
              <h2 className="font-display text-xl font-semibold text-ink">
                One step left: send it to us
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                Opening WhatsApp is your decision, so nothing is sent until you tap Send. Your
                details are already filled in — check them, then send.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHref(receipt.data, receipt.reference)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-primary px-7 py-3.5 text-lg font-medium text-primary-foreground shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Open WhatsApp with my request
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="cursor-pointer font-semibold text-primary underline underline-offset-4"
                >
                  Review what I entered
                </button>
              </div>
            </div>

            <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
              Rather talk to someone now? Call{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {site.phone}
              </a>{" "}
              — the line is answered {site.hours.toLowerCase()}. A request is not a confirmed
              appointment; a coordinator always confirms it with you first.
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Book an Appointment", to: "/book" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Three short steps"
          title="Book an appointment with a named specialist."
          copy="Tell us what you need and when suits you. We save your request, give you a reference, and hand back a WhatsApp message with everything already typed — nothing reaches us until you tap Send. A coordinator confirms your appointment; a request is not a confirmed booking."
        />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <ol className="mb-8 flex flex-wrap items-center gap-3" aria-label="Booking progress">
          {stepLabels.map((label, i) => (
            <li key={label} className="flex items-center gap-3">
              <span
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border-2 border-ink px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em]",
                  i === step
                    ? "bg-primary text-primary-foreground shadow-brutal-sm"
                    : i < step
                      ? "bg-amber-soft text-ink"
                      : "bg-card text-muted-foreground",
                )}
              >
                <span aria-hidden>0{i + 1}</span>
                {label}
                <span className="sr-only">
                  {i < step ? " (completed)" : i === step ? " (current step)" : " (upcoming)"}
                </span>
              </span>
              {i < stepLabels.length - 1 ? (
                <span aria-hidden className="h-0.5 w-4 bg-ink/30" />
              ) : null}
            </li>
          ))}
        </ol>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="brutal-card bg-card p-6 sm:p-10"
          noValidate
        >
          <GuardFields
            startedAt={startedAt}
            companyField={register("company")}
            startedAtField={register("startedAt")}
          />
          {/* Step 1 — need */}
          <div hidden={step !== 0}>
            <fieldset>
              <legend className={labelClass}>Which specialty do you need? *</legend>
              <select
                id="specialty"
                aria-invalid={!!errors.specialty}
                aria-describedby={errors.specialty ? "specialty-error" : undefined}
                className={cn(
                  inputClass,
                  "cursor-pointer",
                  errors.specialty && "border-destructive",
                )}
                {...register("specialty")}
              >
                <option value="" disabled>
                  Choose one…
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
                <option value="not-sure">Not sure yet — help me decide</option>
              </select>
              <FieldError id="specialty-error" message={errors.specialty?.message} />
            </fieldset>

            <fieldset className="mt-8">
              <legend className={labelClass}>How would you like to be seen? *</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {visitOptions.map((o) => (
                  <label
                    key={o.value}
                    className="flex cursor-pointer flex-col gap-1 rounded-xl border-2 border-ink bg-cream p-4 transition-shadow has-[:checked]:bg-amber-soft has-[:checked]:shadow-brutal-sm"
                  >
                    <span className="flex items-start gap-2">
                      <input
                        type="radio"
                        value={o.value}
                        className="mt-1 h-4 w-4 accent-[#0E7C7B]"
                        {...register("visitType")}
                      />
                      <span className="font-semibold text-ink">{o.label}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">{o.desc}</span>
                  </label>
                ))}
              </div>
              <FieldError id="visitType-error" message={errors.visitType?.message} />
            </fieldset>
          </div>

          {/* Step 2 — time */}
          <div hidden={step !== 1}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="preferredDate" className={labelClass}>
                  Preferred date *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  min={today}
                  aria-invalid={!!errors.preferredDate}
                  aria-describedby={errors.preferredDate ? "date-error" : undefined}
                  className={cn(inputClass, errors.preferredDate && "border-destructive")}
                  {...register("preferredDate")}
                />
                <FieldError id="date-error" message={errors.preferredDate?.message} />
              </div>
              <div>
                <label htmlFor="preferredWindow" className={labelClass}>
                  Preferred time window *
                </label>
                <select
                  id="preferredWindow"
                  className={cn(
                    inputClass,
                    "cursor-pointer",
                    errors.preferredWindow && "border-destructive",
                  )}
                  aria-invalid={!!errors.preferredWindow}
                  {...register("preferredWindow")}
                >
                  {timeWindows.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
                <FieldError id="window-error" message={errors.preferredWindow?.message} />
              </div>
            </div>
            <p className="mt-6 rounded-xl border-2 border-dashed border-ink/25 bg-sand/60 p-4 text-sm leading-relaxed text-muted-foreground">
              {site.hours}. Your preference is a request, not a locked slot — a coordinator confirms
              the exact time with you by phone.
            </p>
          </div>

          {/* Step 3 — details */}
          <div hidden={step !== 2}>
            <fieldset className="grid gap-6 sm:grid-cols-2">
              <legend className="sr-only">Your contact details</legend>
              <div>
                <label htmlFor="name" className={labelClass}>
                  Your name *
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Sarah Nakato"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={cn(inputClass, errors.name && "border-destructive")}
                  {...register("name")}
                />
                <FieldError id="name-error" message={errors.name?.message} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+256 …"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={cn(inputClass, errors.phone && "border-destructive")}
                  {...register("phone")}
                />
                <FieldError id="phone-error" message={errors.phone?.message} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={cn(inputClass, errors.email && "border-destructive")}
                  {...register("email")}
                />
                <FieldError id="email-error" message={errors.email?.message} />
              </div>
              <div>
                <label htmlFor="referralSource" className={labelClass}>
                  Referred by (optional)
                </label>
                <input
                  id="referralSource"
                  type="text"
                  placeholder="Doctor, hospital, or how you found us"
                  className={inputClass}
                  {...register("referralSource")}
                />
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="notes" className={labelClass}>
                Anything we should know? (optional)
              </label>
              <textarea
                id="notes"
                rows={4}
                placeholder="e.g. 'Knee replacement in July — struggling with stairs.'"
                aria-invalid={!!errors.notes}
                aria-describedby={errors.notes ? "notes-error" : undefined}
                className={cn(inputClass, "resize-y", errors.notes && "border-destructive")}
                {...register("notes")}
              />
              <FieldError id="notes-error" message={errors.notes?.message} />
            </div>

            <div className="mt-6">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0E7C7B]"
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : "consent-note"}
                  {...register("consent")}
                />
                <span
                  id="consent-note"
                  className="text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  I agree to share these details with Stragenic via WhatsApp to arrange this
                  appointment. WhatsApp&apos;s privacy terms also apply. This is a request only; the
                  clinic must confirm the appointment.
                </span>
              </label>
              <FieldError id="consent-error" message={errors.consent?.message} />
            </div>

            <dl className="mt-8 grid gap-3 rounded-xl border-2 border-ink bg-sand/60 p-5 text-sm sm:grid-cols-3">
              <div>
                <dt className={labelClass}>Specialty</dt>
                <dd className="text-ink">{watch("specialty") || "—"}</dd>
              </div>
              <div>
                <dt className={labelClass}>Visit</dt>
                <dd className="text-ink">{watch("visitType")}</dd>
              </div>
              <div>
                <dt className={labelClass}>When</dt>
                <dd className="text-ink">
                  {watch("preferredDate") || "—"} · {watch("preferredWindow")}
                </dd>
              </div>
            </dl>
          </div>

          {/* Controls */}
          {failure ? <SubmissionFailure note={failure} /> : null}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(s - 1, 0))}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink bg-cream px-6 py-3.5 font-medium text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden /> Back
              </button>
            ) : null}
            {step < stepFields.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink bg-primary px-8 py-3.5 text-lg font-medium text-primary-foreground shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
              >
                Continue <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink bg-primary px-8 py-3.5 text-lg font-medium text-primary-foreground shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal disabled:cursor-wait disabled:opacity-60"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden />
                {isSubmitting ? "Preparing request…" : "Continue to WhatsApp"}
              </button>
            )}
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
              WhatsApp opens with a draft — review it and tap Send
            </p>
          </div>
        </form>
      </section>
    </>
  );
}
