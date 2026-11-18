import { MessageCircle, PhoneCall } from "lucide-react";
import { site } from "@/lib/site";

const linkClass =
  "inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-card px-4 py-2.5 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal";

/**
 * Shown when a submission could not be saved.
 *
 * A toast alone disappears in four seconds and leaves a patient — someone who has
 * just described a stroke, a fracture or a terminal diagnosis to a stranger — with
 * no idea whether their request existed. This keeps the reason on screen, tells
 * them their input is safe, and puts three working routes to the clinic next to it.
 */
export function SubmissionFailure({ note }: { note: string }) {
  return (
    <div role="alert" aria-live="assertive" className="brutal-card mt-6 bg-destructive/5 p-5">
      <p className="font-semibold text-ink">{note}</p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
        Nothing you have typed is lost — correct anything highlighted below and try again, or use
        one of these routes and we will pick it up from here.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={site.phoneHref} className={linkClass}>
          <PhoneCall className="h-4 w-4 text-primary" aria-hidden />
          Call {site.phone}
        </a>
        <a href={site.whatsapp} target="_blank" rel="noreferrer noopener" className={linkClass}>
          <MessageCircle className="h-4 w-4 text-primary" aria-hidden />
          Message on WhatsApp
        </a>
        <a href={`mailto:${site.email}`} className={linkClass}>
          Email {site.email}
        </a>
      </div>
    </div>
  );
}
