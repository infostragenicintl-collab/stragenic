import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { ContactForm } from "@/components/site/contact-form";
import { ClinicMap } from "@/components/site/clinic-map";
import { JsonLd } from "@/components/site/json-ld";
import { site } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Contact & Booking";
const description =
  "Book a consultation or speak with a Stragenic care coordinator in Kampala. Call, WhatsApp or send a confidential enquiry — answered within one working day.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...seoMeta({ title, description, path: "/contact" }),
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${site.url}/contact`,
          name: `Contact ${site.name}`,
          mainEntity: { "@id": `${site.url}/#organization` },
        }}
      />
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Contact & Booking", to: "/contact" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Two taps to a person"
          title="Talk to a care coordinator — not a call centre."
          copy="Tell us what's happening and we'll help you understand the right first step. Routine enquiries are answered within one working day; palliative enquiries within 24 hours."
        />
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
        <aside className="lg:col-span-2">
          <div className="brutal-card bg-card p-7">
            <p className="eyebrow text-primary">Reach us directly</p>
            <ul className="mt-5 space-y-4 text-[0.98rem] text-ink/80">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 hover:text-primary">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-3 hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  WhatsApp our care team
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <address className="not-italic">
                  {site.address}, {site.city}, {site.countryName}
                </address>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {site.hours}
              </li>
            </ul>
          </div>
          <div className="glass mt-6 rounded-2xl border-2 border-ink p-6">
            <p className="font-display text-lg font-semibold text-ink">In an emergency</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
              Stragenic is not an emergency department. If someone is in immediate danger, go to
              your nearest emergency facility — then call us for rehabilitation once they are
              stable.
            </p>
          </div>
        </aside>
      </section>

      <ClinicMap />
    </>
  );
}
