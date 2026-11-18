import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Phone, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { MaskedImage } from "@/components/site/masked-image";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { SiteButton } from "@/components/site/button";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { faqSchema, serviceSchema } from "@/components/site/json-ld-data";
import { relatedServices, serviceBySlug, services, site } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Service not found | Stragenic Clinic International" },
          { name: "robots", content: "noindex, nofollow" },
        ],
        links: [],
      };
    }
    const { seo } = loaderData.service;
    return seoMeta({
      // The authored seo.title carries ad-hoc brand suffixes of two different
      // lengths; strip it and let seoMeta apply the one canonical pattern.
      title: seo.title.split(" | ")[0]!,
      description: seo.description,
      path: `/services/${params.slug}`,
      image: loaderData.service.image,
      imageAlt: loaderData.service.alt,
    });
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  /** Sensitive pathways route to a private conversation, never a form queue. */
  const primaryHref = service.sensitive ? "/contact" : "/book";
  const primaryLabel = service.sensitive ? "Speak with our care team" : "Book an assessment";

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faqs, `${site.url}/services/${service.slug}`)} />

      <section className="border-b-2 border-ink bg-sand-deep">
        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
          <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: service.name }]} />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-primary">{service.tagline}</p>
            <h1 className="display-1 mt-4 text-ink">{service.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <SiteButton href={primaryHref}>{primaryLabel}</SiteButton>
              <SiteButton href={site.phoneHref} variant="outline" external>
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </SiteButton>
            </div>
            <p className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground">
              {site.hours} · {site.address}, {site.city}
            </p>
          </div>
          <Reveal>
            <MaskedImage
              src={service.image}
              alt={service.alt}
              mask={service.mask}
              width={1200}
              height={900}
              eager
              className="aspect-[4/3] border-2 border-ink"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="What we treat" title="Conditions we manage" />
          <ul className="mt-8 space-y-3">
            {service.treats.map((t) => (
              <Reveal key={t} as="li" className="list-none">
                <span className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {t}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Who it's for" title="This service suits" />
          <ul className="mt-8 space-y-3">
            {service.whoFor.map((t) => (
              <Reveal key={t} as="li" className="list-none">
                <span className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {t}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="What to expect"
            title="Your pathway, step by step."
            align="center"
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.expect.map((e, i) => (
              <Reveal
                key={e.title}
                as="li"
                delay={i * 60}
                className="list-none h-full brutal-card bg-card p-6"
              >
                <p className="eyebrow text-primary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{e.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {e.copy}
                </p>
              </Reveal>
            ))}
          </ol>
          {service.sensitive ? (
            <div className="glass mx-auto mt-12 flex max-w-2xl items-start gap-4 rounded-2xl border-2 border-ink p-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
              <p className="text-[0.95rem] leading-relaxed text-ink/80">
                This is sensitive care. Enquiries are handled by a small, named team, at your pace —
                there is no obligation and no follow-up you haven&apos;t asked for.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Questions families ask before booking — indexed as FAQPage rich results. */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Questions"
          title={`About ${service.shortName.toLowerCase()}.`}
          copy="The things people ask us most before their first visit. If yours isn't here, a coordinator can answer it directly."
        />
        <div className="mt-10">
          <FaqAccordion items={service.faqs} idPrefix={`${service.slug}-faq`} />
        </div>
        <p className="mt-8">
          <Link
            to="/faqs"
            className="inline-flex items-center gap-2 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
          >
            All clinic FAQs
          </Link>
        </p>
      </section>

      {/* Internal linking between specialties — spreads authority and catches
          the visitor who picked the wrong pathway. */}
      <section className="border-t-2 border-ink bg-sand-deep">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Also at Stragenic" title="Other specialties" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices(service.slug, 4).map((other) => (
              <li key={other.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: other.slug }}
                  className="brutal-card brutal-card-hover flex h-full flex-col justify-between bg-card p-5"
                >
                  <span className="eyebrow text-primary">{other.shortName}</span>
                  <span className="mt-3 block text-[0.92rem] leading-relaxed text-muted-foreground">
                    {other.navDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground">
            {services.length} specialties · one rehabilitation team · {site.city}
          </p>
        </div>
      </section>

      <CtaBand
        gentle={service.sensitive}
        primaryHref={primaryHref}
        title={
          service.sensitive
            ? "Start with a quiet conversation."
            : `Ready to begin ${service.shortName.toLowerCase()}?`
        }
        primaryLabel={primaryLabel}
      />
    </>
  );
}
