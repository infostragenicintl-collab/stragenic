import { Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake } from "lucide-react";
import type { Service } from "@/lib/site";
import { MaskedImage } from "./masked-image";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="brutal-card brutal-card-hover group relative flex flex-col overflow-hidden bg-card">
      <MaskedImage
        src={service.image}
        alt={service.alt}
        mask={service.mask}
        width={1200}
        height={900}
        className="m-4 mb-0 aspect-[4/3]"
      />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow text-primary">{String(index + 1).padStart(2, "0")}</p>
          {service.sensitive ? (
            <p className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-sand px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/70">
              <HeartHandshake className="h-3 w-3" aria-hidden /> Sensitive-care team
            </p>
          ) : null}
        </div>
        <h3 className="display-3 mt-3 text-ink">
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-primary"
          >
            {service.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-muted-foreground">
          {service.tagline} {service.navDescription}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 font-mono text-[0.75rem] font-medium uppercase tracking-[0.16em] text-primary">
          Explore {service.shortName}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
            aria-hidden
          />
        </p>
      </div>
    </article>
  );
}
