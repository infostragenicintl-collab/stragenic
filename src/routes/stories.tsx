import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { MaskedImage } from "@/components/site/masked-image";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { serviceBySlug, stories } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Patient Stories";
const description =
  "Real recovery outcomes from Stragenic patients and families in Kampala — published with recorded consent, which may be withdrawn at any time.";

export const Route = createFileRoute("/stories")({
  head: () => ({
    ...seoMeta({ title, description, path: "/stories", image: stories[0]?.image ?? undefined }),
  }),
  component: Stories,
});

function Stories() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Patient Stories", to: "/stories" }]} />
        <SectionHeading
          as="h1"
          eyebrow="With consent"
          title="Outcomes, in their own words."
          copy="Every story here is published with the explicit, recorded consent of the patient or family — and that consent can be withdrawn at any time, immediately and without explanation."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {stories.map((s, i) => {
            const svc = serviceBySlug(s.service);
            return (
              <Reveal key={s.name} delay={i * 60} className="h-full">
                <figure className="brutal-card flex h-full flex-col gap-6 bg-card p-7 sm:flex-row">
                  {s.image ? (
                    <MaskedImage
                      src={s.image}
                      alt={`${s.name} — ${s.context}`}
                      mask="pill"
                      width={520}
                      height={520}
                      className="h-48 w-36 shrink-0"
                    />
                  ) : null}
                  <div className="flex flex-col">
                    <blockquote className="font-display text-lg italic leading-relaxed text-ink">
                      “{s.quote}”
                    </blockquote>
                    <figcaption className="mt-5">
                      <p className="font-semibold text-ink">{s.name}</p>
                      <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {s.context}
                      </p>
                    </figcaption>
                    {svc ? (
                      <Link
                        to="/services/$slug"
                        params={{ slug: svc.slug }}
                        className="mt-4 inline-block w-fit rounded-full border-2 border-ink bg-sand px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {svc.shortName}
                      </Link>
                    ) : null}
                  </div>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
