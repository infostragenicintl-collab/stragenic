import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Award,
  Brain,
  Cpu,
  Eye,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartPulse,
  Lightbulb,
  Megaphone,
  Network,
  Scale,
  ShieldCheck,
  Target,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteButton } from "@/components/site/button";
import { aboutImage, site } from "@/lib/site";
import { seoMeta } from "@/lib/seo";

const title = "About our clinic";
const description =
  "Discover Stragenic Clinic International's vision, mission, goal, core values and objectives for compassionate trauma, stroke and palliative care.";

const values = [
  {
    icon: HandHeart,
    title: "Compassion",
    copy: "Providing care with empathy, respect, and dignity.",
  },
  {
    icon: Award,
    title: "Excellence",
    copy: "Maintaining the highest standards of clinical practice and service delivery.",
  },
  {
    icon: UserRound,
    title: "Patient-Centered Care",
    copy: "Tailoring care to the unique needs, preferences, and goals of each patient.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    copy: "Upholding honesty, accountability, and ethical conduct.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    copy: "Applying evidence-based approaches and modern healthcare solutions.",
  },
  {
    icon: UsersRound,
    title: "Teamwork",
    copy: "Promoting multidisciplinary collaboration for holistic patient care.",
  },
  {
    icon: Heart,
    title: "Respect for Dignity",
    copy: "Honoring the worth, rights, and choices of every patient and family.",
  },
  {
    icon: Handshake,
    title: "Community Impact",
    copy: "Improving health outcomes through education, outreach, and advocacy.",
  },
];

const objectives = [
  {
    icon: Activity,
    copy: "Provide timely and effective trauma assessment, treatment, and rehabilitation services.",
  },
  {
    icon: Brain,
    copy: "Deliver comprehensive stroke rehabilitation programs that maximize recovery and independence.",
  },
  {
    icon: HeartPulse,
    copy: "Offer high-quality palliative care focused on symptom management, comfort, and quality of life.",
  },
  {
    icon: HandHeart,
    copy: "Support families and caregivers through education, counseling, and care planning.",
  },
  {
    icon: Network,
    copy: "Strengthen multidisciplinary collaboration among healthcare professionals to improve patient outcomes.",
  },
  {
    icon: Megaphone,
    copy: "Expand community awareness on injury prevention, stroke recognition, rehabilitation, and palliative care.",
  },
  {
    icon: GraduationCap,
    copy: "Invest in staff training and professional development in trauma, stroke, and palliative care specialties.",
  },
  {
    icon: Cpu,
    copy: "Utilize evidence-based practices and appropriate technologies to enhance patient care and safety.",
  },
  {
    icon: Handshake,
    copy: "Develop partnerships with healthcare institutions, insurers, and community organizations to improve access to specialized services.",
  },
  {
    icon: Scale,
    copy: "Ensure organizational sustainability while maintaining affordable and high-quality care.",
  },
];

function GoalParallaxImage() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bounds = element.getBoundingClientRect();
        const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
        const clamped = Math.max(0, Math.min(1, progress));
        setOffset((clamped - 0.5) * 48);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="mask-arch relative aspect-[4/3] overflow-hidden border-2 border-ink bg-sand shadow-brutal-lg"
    >
      <img
        src={aboutImage}
        alt="Stragenic Clinic International, a center for compassionate specialist care"
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.12)` }}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      <p className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.18em] text-cream">
        Stragenic Clinic International
      </p>
    </div>
  );
}

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seoMeta({ title, description, path: "/about", image: aboutImage }),
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-2 border-ink bg-ink">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img
            src={aboutImage}
            alt=""
            width={1600}
            height={1100}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28">
          <Breadcrumbs items={[{ label: "About Stragenic", to: "/about" }]} />
          <div className="max-w-4xl pt-16 sm:pt-24">
            <p className="eyebrow text-teal-glow">Stragenic Clinic International</p>
            <h1 className="display-1 mt-5 text-cream">
              Restoring hope.
              <br />
              Enhancing life.
            </h1>
            <p className="mt-6 max-w-2xl font-display text-4xl italic leading-relaxed text-cream/80 sm:text-3xl">
              “Preserving Dignity.”
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
        <Reveal>
          <article className="brutal-card h-full bg-card p-7 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-ink bg-primary/10">
                <Target className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden />
              </span>
              <p className="eyebrow text-primary">Our mission</p>
            </div>
            <h2 className="mt-7 font-display text-2xl font-medium leading-relaxed text-ink sm:text-3xl">
              To provide comprehensive trauma, stroke, and palliative care services that restore
              function, relieve suffering, improve quality of life, and support patients and their
              families through every stage of care.
            </h2>
          </article>
        </Reveal>
        <Reveal delay={100}>
          <article className="brutal-card h-full bg-amber-soft p-7 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-ink bg-card">
                <Eye className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden />
              </span>
              <p className="eyebrow text-primary">Our vision</p>
            </div>
            <h2 className="mt-7 font-display text-2xl font-medium leading-relaxed text-ink sm:text-3xl">
              To be a leading center of excellence in trauma care, stroke rehabilitation, and
              palliative care, transforming lives through compassionate, evidence-based, and
              patient-centered healthcare.
            </h2>
          </article>
        </Reveal>
      </section>

      <section className="border-y-2 border-ink bg-sand-deep">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <GoalParallaxImage />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Our main goal"
              title="Specialized care that helps life move forward."
              copy="To deliver specialized, accessible, and high-quality trauma, stroke, and palliative care services that promote recovery, dignity, independence, and well-being for patients and their families."
            />
            <div className="mt-8">
              <SiteButton href="/services">Explore our services</SiteButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="What guides us"
          title="Our core values."
          copy="The principles behind every interaction, clinical decision, and commitment to our community."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title: valueTitle, copy }, index) => (
            <Reveal key={valueTitle} delay={(index % 4) * 50}>
              <article className="brutal-card h-full bg-card p-6 transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} aria-hidden />
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold text-ink">{valueTitle}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading
            eyebrow="How we put our mission to work"
            title="Our strategic objectives."
            copy="Ten practical commitments guide how we deliver care, develop our people, and serve the community."
            dark
          />
          <ol className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {objectives.map(({ icon: Icon, copy }, index) => (
              <li
                key={copy}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-cream/15 py-5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
              >
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-cream/25 text-teal-glow">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="flex gap-3 text-[0.98rem] leading-relaxed text-cream/80">
                  <span className="font-mono text-xs text-teal-glow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {copy}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="glass rounded-[1.75rem] border-2 border-ink bg-amber-soft px-6 py-12 text-center shadow-brutal sm:px-12 sm:py-16">
          <p className="eyebrow text-primary">Our promise</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">
            “Restoring Hope, Enhancing Life, Preserving Dignity.”
          </h2>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {site.name}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
