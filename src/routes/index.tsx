import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Stethoscope } from "lucide-react";
import heroBackpain from "@/assets/hero-backpain.jpg";
import { HeroCarousel } from "@/components/site/hero-carousel";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Reveal } from "@/components/site/reveal";
import { MaskedImage } from "@/components/site/masked-image";
import { CtaBand } from "@/components/site/cta-band";
import { SiteButton } from "@/components/site/button";
import {
  journeySteps,
  conservativeImage,
  services,
  stories,
} from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "Stragenic Clinic International | Specialist Rehabilitation, Kampala";
const description =
  "Physiotherapy, trauma management, geriatric & senior care, palliative care and a dedicated Back Pain Clinic in Kampala. Named specialists, honest plans, dignified care.";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seoMeta({ title, description, path: "/", image: heroBackpain }),
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Organization + WebSite JSON-LD are emitted once, globally, in __root. */}
      <h1 className="sr-only">
        Stragenic Clinic International — specialist rehabilitation in Kampala, Uganda
      </h1>

      <HeroCarousel />

      {/* Trust stats */}
      {/* <section className="border-y-2 border-ink bg-sand">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-12 sm:px-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-4 text-center lg:px-6">
              <p className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                {s.value}
                <span className="text-primary">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="Five specialties"
          title={
            <>
              We specialise in —{" "}
              <em className="font-display italic text-primary">patient-centred care</em>.
            </>
          }
          copy="Each specialty is comprehensive by design and personalised in approach. Our team of experienced technicians deliver exceptional care through passionate care and cutting edge treatment procedures"
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} className="h-full">
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
          <Reveal delay={services.length * 60} className="h-full">
            <div className="glass flex h-full flex-col justify-between rounded-[1.75rem] border-2 border-ink p-7">
              <div>
                <Stethoscope className="h-8 w-8 text-primary" aria-hidden />
                <p className="display-3 mt-4 text-ink">Not sure which service fits?</p>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                  Describe what's happening and a care coordinator will point you to the right
                  specialist — even if that specialist isn't us.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3">
                <SiteButton href="/contact" size="sm">
                  Talk to a coordinator
                </SiteButton>
                <SiteButton href="/services" variant="outline" size="sm">
                  Compare all specialties
                </SiteButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About strip */}
      <section className="border-y-2 border-ink bg-sand-deep">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <MaskedImage
              src={conservativeImage}
              alt="The Stragenic Clinic International reception in Kampala"
              mask="arch"
              width={1200}
              height={900}
              className="aspect-[4/3] border-2 border-ink"
            />
          </Reveal>
          <Reveal delay={80}>
            <SectionHeading
              eyebrow={`Frontier technology`}
              title= "Experience the power of conservative surgery"
              copy="Conservative management of fractures,which comprises closed reduction
              , immobilization, and supportive care is the definitive treatment for closed, stable, and/or simple fractures."
            />
            <div className="glass mt-8 flex items-start gap-4 rounded-2xl border-2 border-ink p-5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
              <p className="text-[0.95rem] leading-relaxed text-ink/80">
                <span className="font-semibold">Stragenic Clinic International </span> is among the few trauma mangement and physiotherap clinics in Uganda tht applies conservative <span className="font-semibold">conservative management</span> in the tratment of fractures.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <SiteButton href="/about">About the clinic</SiteButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow="The patient journey"
          title="Five steps, no unknowns."
          copy="From your first call to your final review — here is exactly how care works at Stragenic."
          align="center"
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {journeySteps.map((s, i) => (
            <Reveal
              key={s.step}
              as="li"
              delay={i * 60}
              className="h-full list-none brutal-card bg-card p-6"
            >
              <p className="eyebrow text-primary">{s.step}</p>
              <p className="mt-3 font-display text-xl font-semibold text-ink">{s.title}</p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {s.copy}
              </p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link
            to="/patient-journey"
            className="inline-flex items-center gap-2 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
          >
            See the journey in detail
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Stories */}
      <section className="border-y-2 border-ink bg-ink">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Patient stories"
            title="Outcomes, in their own words."
            copy="Published with the written consent of the people who lived them."
            dark
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {stories.slice(0, 2).map((s, i) => (
              <Reveal key={s.name} delay={i * 80} className="h-full">
                <figure className="glass-ink flex h-full flex-col gap-6 rounded-[1.75rem] p-7 sm:flex-row">
                  {s.image ? (
                    <MaskedImage
                      src={s.image}
                      alt={`${s.name}, ${s.context}`}
                      mask="pill"
                      width={520}
                      height={520}
                      className="h-40 w-32 shrink-0 sm:h-48"
                    />
                  ) : null}
                  <div>
                    <blockquote className="font-display text-lg italic leading-relaxed text-cream">
                      “{s.quote}”
                    </blockquote>
                    <figcaption className="mt-4">
                      <p className="font-semibold text-cream">{s.name}</p>
                      <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cream/60">
                        {s.context}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <SiteButton href="/stories" variant="outline-cream">
              Read more stories
            </SiteButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
