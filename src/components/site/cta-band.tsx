import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SiteButton } from "./button";
import { Eyebrow } from "./section-heading";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

/**
 * Closing conversion band.
 *
 * `primaryHref` is explicit because the label and the destination used to
 * disagree: the navbar said "Book a Consultation" -> /book while an identical
 * CTA band label here pointed at /contact, so the funnel meant two different
 * things depending on where the visitor clicked.
 */
export function CtaBand({
  title = "Not sure where to begin? Start with a conversation.",
  copy = "Tell us what's happening — a care coordinator will help you understand whether Stragenic is right for you, and what the first step looks like. No pressure, no obligation.",
  primaryLabel = "Book a Consultation",
  primaryHref = "/book",
  gentle = false,
}: {
  title?: string;
  copy?: string;
  primaryLabel?: string;
  primaryHref?: string;
  gentle?: boolean;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal>
        <div
          className={cn(
            "relative overflow-hidden rounded-[2rem] border-2 border-ink px-6 py-14 text-center sm:px-12 sm:py-20",
            gentle ? "bg-sand-deep" : "bg-ink",
          )}
        >
          {/* deco squares */}
          <span
            aria-hidden
            className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl border-2 border-ink bg-amber"
          />
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-8 -right-8 h-32 w-32 rounded-full border-2 border-ink",
              gentle ? "bg-card" : "bg-primary",
            )}
          />
          <span
            aria-hidden
            className={cn(
              "absolute right-10 top-10 hidden h-4 w-4 border-2 sm:block",
              gentle ? "border-ink bg-primary" : "border-ink bg-amber",
            )}
          />

          <div className="relative mx-auto max-w-2xl">
            <Eyebrow className={cn("justify-center", gentle ? "text-primary" : "text-teal-glow")}>
              {gentle ? "At your pace" : "Take the first step"}
            </Eyebrow>
            <h2 className={cn("display-2 mt-4", gentle ? "text-ink" : "text-cream")}>{title}</h2>
            <p
              className={cn(
                "mt-5 text-lg leading-relaxed",
                gentle ? "text-ink/70" : "text-cream/75",
              )}
            >
              {copy}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <SiteButton href={primaryHref} variant={gentle ? "primary" : "amber"}>
                {primaryLabel}
              </SiteButton>
              <SiteButton
                href={site.whatsapp}
                variant={gentle ? "outline" : "outline-cream"}
                external
              >
                Message on WhatsApp
              </SiteButton>
            </div>
            <a
              href={site.phoneHref}
              className={cn(
                "mt-6 inline-flex items-center gap-2 font-mono text-[0.8rem] uppercase tracking-[0.16em] underline-offset-4 hover:underline",
                gentle ? "text-ink" : "text-cream/80",
              )}
            >
              <Phone className="h-4 w-4" aria-hidden /> or call {site.phone}
            </a>
            <p className="sr-only">
              Stragenic Clinic International — {site.address}, {site.city}, {site.countryName}. Open{" "}
              {site.hours}.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
