import { Link } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Persistent booking bar on mobile — the PRD's "≤ 2 taps to contact" rule.
 */
export function MobileCtaBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t-2 border-ink bg-cream md:hidden"
    >
      <a
        href={site.phoneHref}
        className="flex flex-col items-center gap-1 py-2.5 text-ink transition-colors hover:bg-sand"
        aria-label={`Call ${site.phone}`}
      >
        <Phone className="h-5 w-5" aria-hidden />
        <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em]">
          Call
        </span>
      </a>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer noopener"
        className="flex flex-col items-center gap-1 border-x-2 border-ink py-2.5 text-ink transition-colors hover:bg-sand"
        aria-label="Message us on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em]">
          WhatsApp
        </span>
      </a>
      <Link
        to="/book"
        className="flex flex-col items-center gap-1 bg-primary py-2.5 text-primary-foreground"
        aria-label="Book a consultation"
      >
        <CalendarCheck className="h-5 w-5" aria-hidden />
        <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em]">
          Book
        </span>
      </Link>
    </nav>
  );
}
