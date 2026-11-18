import { Link } from "@tanstack/react-router";
import { Clock, HeartHandshake, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { services, site } from "@/lib/site";

const clinicLinks = [
  { to: "/about", label: "About Stragenic" },
  { to: "/patient-journey", label: "Patient Journey" },
  { to: "/stories", label: "Patient Stories" },
  { to: "/resources", label: "Insights" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact & Booking" },
];

const legalLinks = [
  { to: "/legal/privacy", label: "Privacy Policy" },
  { to: "/legal/terms", label: "Terms of Use" },
  { to: "/legal/patient-rights", label: "Patient Rights & Confidentiality" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-semibold tracking-tight">
              Stragenic<span className="text-teal-glow">.</span>
            </p>
            <p className="eyebrow mt-1 text-[0.6rem] text-cream/60">Clinic International</p>
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-cream/70">
              A specialist rehabilitation institution — physiotherapy, trauma management, geriatric
              care, palliative care and the Back Pain Clinic. Never a general clinic; always
              specialists.
            </p>
            <div className="glass-ink mt-6 flex items-start gap-3 rounded-2xl p-4">
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-teal-glow" aria-hidden />
              <p className="text-sm leading-relaxed text-cream/80">
                <span className="font-semibold text-cream"> Restoring Life.</span> Enhancing Lives. Preserving Dignity.
              </p>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer services">
            <p className="eyebrow text-teal-glow">Services</p>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-[0.95rem] text-cream/75 transition-colors hover:text-cream"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Footer clinic">
            <p className="eyebrow text-teal-glow">The Clinic</p>
            <ul className="mt-4 space-y-2.5">
              {clinicLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[0.95rem] text-cream/75 transition-colors hover:text-cream"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow text-teal-glow">Reach Us</p>
            <ul className="mt-4 space-y-3.5 text-[0.95rem] text-cream/75">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-cream"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 transition-colors hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden />
                  WhatsApp our care team
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-teal-glow" aria-hidden />
                {site.address}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-teal-glow" aria-hidden />
                {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-cream/50">
            © 2026 Stragenic Clinic International · Kampala, Uganda
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-cream/50 transition-colors hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
