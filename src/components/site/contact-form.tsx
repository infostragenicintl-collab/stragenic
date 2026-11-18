import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { services, site } from "@/lib/site";
import { enquirySchema, type EnquiryInput } from "@/lib/booking-schema";
import { submitEnquiry } from "@/lib/booking.functions";
import { GuardFields } from "@/components/site/guard-fields";
import { useFormStartedAt } from "@/hooks/use-form-started-at";
import { SubmissionFailure } from "@/components/site/submission-failure";
import { cn } from "@/lib/utils";

type Enquiry = EnquiryInput;

const inputClass =
  "w-full rounded-xl border-2 border-ink bg-card px-4 py-3 text-base text-ink placeholder:text-muted-foreground/60 transition-shadow focus-visible:shadow-brutal-sm";
const labelClass =
  "mb-2 block font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink";

export function ContactForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const startedAt = useFormStartedAt();
  const send = useServerFn(submitEnquiry);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { audience: "patient", specialty: "" },
  });

  const onSubmit = async (data: Enquiry) => {
    try {
      await send({ data });
      setFailure(null);
      setSubmitted(data.name);
    } catch (error) {
      setFailure(
        error instanceof Error && error.message.trim() !== ""
          ? error.message
          : `We couldn't send your enquiry just now. Please call us on ${site.phone}.`,
      );
    }
  };

  if (submitted) {
    return (
      <div className="brutal-card bg-card p-8 text-center sm:p-12" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-primary/10">
          <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
        </span>
        <h2 className="display-3 mt-6 text-ink">Thank you, {submitted.split(" ")[0]}.</h2>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
          Your enquiry has been received. A named care coordinator — not a call centre — will
          contact you within one working day. If your need is urgent, call us now on{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="brutal-card bg-card p-6 sm:p-10" noValidate>
      <GuardFields
        startedAt={startedAt}
        companyField={register("company")}
        startedAtField={register("startedAt")}
      />
      <fieldset className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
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
          {errors.name ? (
            <p id="name-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
              {errors.name.message}
            </p>
          ) : null}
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
          {errors.phone ? (
            <p id="phone-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
              {errors.phone.message}
            </p>
          ) : null}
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
          {errors.email ? (
            <p id="email-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
              {errors.email.message}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="specialty" className={labelClass}>
            Which specialty? *
          </label>
          <select
            id="specialty"
            aria-invalid={!!errors.specialty}
            aria-describedby={errors.specialty ? "specialty-error" : undefined}
            className={cn(inputClass, "cursor-pointer", errors.specialty && "border-destructive")}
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
          {errors.specialty ? (
            <p
              id="specialty-error"
              role="alert"
              className="mt-2 text-sm font-medium text-destructive"
            >
              {errors.specialty.message}
            </p>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={labelClass}>I am enquiring as…</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-ink bg-cream p-4 transition-shadow has-[:checked]:bg-amber-soft has-[:checked]:shadow-brutal-sm">
            <input
              type="radio"
              value="patient"
              className="mt-1 h-4 w-4 accent-[#0E7C7B]"
              {...register("audience")}
            />
            <span>
              <span className="block font-semibold text-ink">A patient or family member</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Personal or family care enquiry
              </span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-ink bg-cream p-4 transition-shadow has-[:checked]:bg-amber-soft has-[:checked]:shadow-brutal-sm">
            <input
              type="radio"
              value="clinician"
              className="mt-1 h-4 w-4 accent-[#0E7C7B]"
              {...register("audience")}
            />
            <span>
              <span className="block font-semibold text-ink">A clinician / partner</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Professional referral — routed to our clinical team
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="message" className={labelClass}>
          How can we help? *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="A sentence or two is enough — e.g. 'My father had a stroke in June and we need rehabilitation at home.'"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, "resize-y", errors.message && "border-destructive")}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
            {errors.message.message}
          </p>
        ) : null}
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
          <span id="consent-note" className="text-[0.95rem] leading-relaxed text-muted-foreground">
            I consent to Stragenic using this information only to respond to my enquiry. I
            understand it is treated as confidential medical information, never shared for
            marketing, and never added to mailing lists.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {failure ? <SubmissionFailure note={failure} /> : null}

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-ink bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-0 active:translate-y-0 active:shadow-none disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Send Enquiry"}
        </button>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
          Encrypted in transit · minimal retention
        </p>
      </div>
    </form>
  );
}
