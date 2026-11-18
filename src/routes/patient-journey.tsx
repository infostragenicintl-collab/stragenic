import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { MaskedImage } from "@/components/site/masked-image";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { journeyImage, journeySteps } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "The Patient Journey";
const description =
  "Exactly what happens from your first call to your final review at Stragenic — intake, specialist assessment, a written care plan and scheduled progress reviews.";

export const Route = createFileRoute("/patient-journey")({
  head: () => ({
    ...seoMeta({ title, description, path: "/patient-journey", image: journeyImage }),
  }),
  component: PatientJourney,
});

function PatientJourney() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Patient Journey", to: "/patient-journey" }]} />
        <div className="grid items-center gap-12 pb-16 lg:grid-cols-2">
          <div>
            <h1 className="display-1 text-ink">No unknowns, at any stage.</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Most people arrive uncertain about what a specialist clinic will ask of them. So we
              publish the whole process — every step, who you meet, and when costs are discussed.
            </p>
          </div>
          <Reveal>
            <MaskedImage
              src={journeyImage}
              alt="A care coordinator explaining a treatment plan to a patient and family member"
              mask="drop"
              width={1200}
              height={900}
              eager
              className="aspect-[4/3] border-2 border-ink"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-sand">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="Step by step" title="How care unfolds." align="center" />
          <ol className="mt-12 space-y-6">
            {journeySteps.map((s, i) => (
              <Reveal
                as="li"
                key={s.step}
                delay={i * 60}
                className="brutal-card flex list-none gap-5 bg-card p-6 sm:p-7"
              >
                <span className="font-display text-3xl font-semibold text-primary">{s.step}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted-foreground">
                    {s.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
