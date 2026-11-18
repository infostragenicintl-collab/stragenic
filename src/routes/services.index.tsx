import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { JsonLd } from "@/components/site/json-ld";
import { itemListSchema } from "@/components/site/json-ld-data";
import { services } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Our Specialties";
const description =
  "Compare the five Stragenic specialties — physiotherapy, trauma management, geriatric & senior care, palliative care and the Back Pain Clinic — and find the right pathway.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...seoMeta({ title, description, path: "/services" }),
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <>
      <JsonLd data={itemListSchema(services)} />
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Services", to: "/services" }]} />
        {/* This page had no h1 at all — the lead was an h2. */}
        <SectionHeading
          as="h1"
          eyebrow="Five specialties"
          title={
            <>
              One rehabilitation team,{" "}
              <em className="font-display italic text-primary">five defined pathways</em>.
            </>
          }
          copy="Every specialty has a named clinical lead, a published assessment process and a transparent cost schedule. Choose the closest fit — we will confirm or redirect you honestly."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} className="h-full">
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
