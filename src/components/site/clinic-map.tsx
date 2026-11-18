import { ExternalLink, MapPin } from "lucide-react";
import { site } from "@/lib/site";

const mapsUrl = site.mapsPlaceUrl;

// Keyless Google Maps embed — renders the clinic location by default, no API
// key or Lovable connector required.
const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=16&output=embed`;

export function ClinicMap() {
  return (
    <section aria-labelledby="clinic-location-heading" className="border-t-2 border-ink bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary">Find the clinic</p>
            <h2 id="clinic-location-heading" className="display-2 mt-3 text-ink">
              Plan your visit.
            </h2>
            <p className="mt-4 flex items-start gap-2 text-muted-foreground">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>{site.address}</span>
            </p>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex w-fit items-center gap-2 rounded-xl border-2 border-ink bg-amber px-5 py-3 font-semibold text-ink shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Get directions to Stragenic Clinic International in Google Maps (opens in a new tab)"
          >
            Get directions
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-brutal">
          <iframe
            title="Google map showing Stragenic Clinic International"
            src={embedUrl}
            className="h-[26rem] w-full border-0 lg:h-[32rem]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
