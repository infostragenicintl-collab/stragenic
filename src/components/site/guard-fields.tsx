import type { UseFormRegisterReturn } from "react-hook-form";

/**
 * The two fields the server-side guard (`src/lib/form-guard.ts`) expects on every
 * public form, kept in one place so the enquiry form and the booking wizard cannot
 * drift apart from the schema.
 *
 * The already-typed `register` results come in as props rather than a `register`
 * function, because `Path<T>` would not let one component name fields of an
 * arbitrary form type without a cast.
 */

export function GuardFields({
  startedAt,
  companyField,
  startedAtField,
}: {
  startedAt: number;
  companyField: UseFormRegisterReturn;
  startedAtField: UseFormRegisterReturn;
}) {
  return (
    <>
      {/* Honeypot. In the DOM but moved off-screen and out of the tab order, so it
          can never become a keyboard trap or a screen-reader oddity. A person
          cannot fill it; a scraper that fills every text input it finds will. */}
      <div aria-hidden className="absolute h-px w-px -left-[9999px] overflow-hidden top-auto">
        <label htmlFor={companyField.name}>Company (leave blank)</label>
        <input
          {...companyField}
          id={companyField.name}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="pointer-events-none font-mono"
        />
      </div>
      <input {...startedAtField} type="hidden" autoComplete="off" defaultValue={startedAt} />
    </>
  );
}
