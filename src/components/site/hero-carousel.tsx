import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroSlides, site } from "@/lib/site";
import { SiteButton } from "./button";

function renderTitle(title: string, accent: string) {
  const idx = title.indexOf(accent);
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <em className="font-display italic text-primary">{accent}</em>
      {title.slice(idx + accent.length)}
    </>
  );
}

/**
 * Hero carousel — image + CTA slides. Autoplay pauses on hover/focus, stops
 * entirely under prefers-reduced-motion. Keyboard: tab to controls.
 */
export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => {
      if (!document.hidden) emblaApi.scrollNext();
    }, 6500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [emblaApi, paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Stragenic specialties"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {heroSlides.map((slide, i) => (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${heroSlides.length}: ${slide.eyebrow}`}
              aria-hidden={selected !== i}
              inert={selected !== i}
              className="relative min-w-0 flex-[0_0_100%]"
            >
              <div className="relative flex min-h-[86svh] items-end sm:items-center">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={1600}
                  height={900}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/10"
                />
                <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pb-16">
                  <div className="glass max-w-xl rounded-3xl p-7 sm:p-10">
                    <p className="eyebrow text-primary">{slide.eyebrow}</p>
                    {/* Not <h1>: three slides meant three h1s per page load. The
                        page owns exactly one h1; this is the styled lead. */}
                    <p className="display-1 mt-4 text-ink">
                      {renderTitle(slide.title, slide.accent)}
                    </p>
                    <p className="mt-5 text-lg leading-relaxed text-ink/75">{slide.copy}</p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <SiteButton href={slide.cta.href}>{slide.cta.label}</SiteButton>
                      <SiteButton href={slide.secondary.href} variant="outline">
                        {slide.secondary.label}
                      </SiteButton>
                    </div>
                  </div>
                </div>
                <p className="eyebrow absolute right-6 top-24 hidden text-cream/80 sm:block">
                  {String(i + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.eyebrow}
                type="button"
                aria-current={selected === i}
                aria-label={`Go to slide ${i + 1}: ${slide.eyebrow}`}
                onClick={() => scrollTo(i)}
                className={cn(
                  "h-3 cursor-pointer border-2 border-ink transition-all duration-300",
                  selected === i ? "w-9 bg-amber" : "w-3 bg-cream/70 hover:bg-cream",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="grid h-12 w-12 cursor-pointer place-items-center rounded-xl border-2 border-ink bg-cream text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal active:translate-y-0 active:shadow-none"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next slide"
              className="grid h-12 w-12 cursor-pointer place-items-center rounded-xl border-2 border-ink bg-cream text-ink shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal active:translate-y-0 active:shadow-none"
            >
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Sliding trust strip */}
      <div className="border-y-2 border-ink bg-ink py-3.5">
        <p className="eyebrow mx-auto max-w-7xl px-4 text-center text-[0.65rem] text-cream/70 sm:px-6">
          Physiotherapy · Trauma Management · Geriatric &amp; Senior Care · Palliative Care · Back
          Pain Clinic — {site.address}, {site.city}
        </p>
      </div>
    </section>
  );
}
