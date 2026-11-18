import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { insights, serviceBySlug, services } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Insights & Patient Resources";
const description =
  "Practical guidance from Stragenic clinicians in Kampala — trauma recovery, back pain, senior safety at home and what palliative care really means.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    ...seoMeta({ title, description, path: "/resources" }),
  }),
  component: Resources,
});

function Resources() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Insights", to: "/resources" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Insights"
          title="Clinical guidance, written for families."
          copy="Short, practical pieces from the clinicians who write our care plans — no jargon, no scare tactics."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {insights.map((a, i) => {
            const svc = serviceBySlug(a.service);
            const href = svc ? `/services/${svc.slug}` : "/faqs";
            return (
              <Reveal key={a.title} delay={i * 60} className="h-full">
                <article className="brutal-card brutal-card-hover relative h-full bg-card p-7">
                  <div className="flex items-center gap-3">
                    <p className="eyebrow text-primary">{a.category}</p>
                    <span aria-hidden className="h-1 w-1 rounded-full bg-ink/30" />
                    <time className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                      {a.date}
                    </time>
                  </div>
                  {/* The excerpt used to be the whole card — a dead end with no
                      way forward. Each piece now routes to the pathway page
                      that carries the substantive guidance. */}
                  <h2 className="display-3 mt-4 text-ink">
                    <Link
                      to={href}
                      className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-primary"
                    >
                      {a.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                    {a.excerpt}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-primary">
                    {svc ? `Read about ${svc.shortName}` : "All questions answered"}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Where families usually land next from here. */}
      <section className="border-t-2 border-ink bg-sand-deep">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Choose by need" title="Start with a specialty" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="brutal-card brutal-card-hover flex h-full flex-col justify-between bg-card p-5"
                >
                  <span className="eyebrow text-primary">{service.shortName}</span>
                  <span className="mt-3 block text-[0.92rem] leading-relaxed text-muted-foreground">
                    {service.navDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Can't find what you need?"
        copy="Describe your situation to a care coordinator and we'll point you to the right guidance — even when that guidance is another clinic."
        primaryLabel="Talk to a coordinator"
        primaryHref="/contact"
      />
    </>
  );
}
