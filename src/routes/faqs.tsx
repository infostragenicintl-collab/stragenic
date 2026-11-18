import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaBand } from "@/components/site/cta-band";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { JsonLd } from "@/components/site/json-ld";
import { faqSchema } from "@/components/site/json-ld-data";
import { generalFaqs, services, site } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Frequently Asked Questions";
const description =
  "Answers about Stragenic services, referrals, appointments, costs, home visits and confidentiality in Kampala.";

/** Every question on the page, in render order — one FAQPage node for the crawler. */
const allFaqs = [...generalFaqs, ...services.flatMap((service) => service.faqs)];

/** Anchor targets for the jump list. */
const faqSections = [
  { id: "general", label: "Getting started" },
  ...services.map((service) => ({ id: service.slug, label: service.shortName })),
];

export const Route = createFileRoute("/faqs")({
  head: () => ({
    ...seoMeta({ title, description, path: "/faqs" }),
  }),
  component: Faqs,
});

function Faqs() {
  return (
    <>
      <JsonLd data={faqSchema(allFaqs, `${site.url}/faqs`)} />

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "FAQs", to: "/faqs" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Clear answers"
          title="Frequently asked questions."
          copy="Find practical information about our services, appointments and what to expect. If you still have a question, our care coordinators can help."
          align="center"
        />
      </section>

      {/* Jump list — 26 questions across six groups is a lot to scroll blind. */}
      <nav aria-label="FAQ sections" className="mx-auto max-w-4xl px-4 sm:px-6">
        <ul className="flex flex-wrap justify-center gap-2">
          {faqSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-block rounded-xl border-2 border-ink bg-card px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink transition-all hover:-translate-y-0.5 hover:shadow-brutal-sm"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mx-auto max-w-4xl space-y-16 px-4 py-16 sm:px-6">
        <div id="general" className="scroll-mt-28">
          <SectionHeading eyebrow="Getting started" title="Care at Stragenic" />
          <div className="mt-8">
            <FaqAccordion items={generalFaqs} idPrefix="general-faq" />
          </div>
        </div>
        {services.map((service) => (
          <div key={service.slug} id={service.slug} className="scroll-mt-28">
            <SectionHeading eyebrow="Our services" title={service.shortName} />
            <div className="mt-8">
              <FaqAccordion items={service.faqs} idPrefix={`${service.slug}-faq`} />
            </div>
          </div>
        ))}
      </section>

      <CtaBand primaryLabel="Ask a care coordinator" primaryHref="/contact" />
    </>
  );
}
