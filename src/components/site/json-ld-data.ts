import { site, type Service } from "@/lib/site";

/**
 * Structured data derived from `site` — the hard-coded duplicate that used to
 * live here carried a different street, phone and email to the visible UI,
 * which is exactly the NAP inconsistency that suppresses local rankings.
 */

/** Drops "" / undefined / [] values so schema.org never receives an empty field. */
function clean<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    out[key] = value;
  }
  return out as T;
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address,
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
};

export const organizationSchema = clean({
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "MedicalOrganization"],
  "@id": `${site.url}/#organization`,
  name: site.legalName,
  alternateName: site.shortName,
  slogan: site.motto,
  description:
    "Specialist rehabilitation institution in Kampala, Uganda — physiotherapy, trauma management, geriatric & senior care, palliative care and a dedicated Back Pain Clinic.",
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  address: postalAddress,
  areaServed: { "@type": "Place", name: "Kampala Metropolitan Area, Uganda" },
  openingHoursSpecification: DAYS.map((dayOfWeek) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek,
    opens: site.openFrom,
    closes: site.openUntil,
  })),
  medicalSpecialty: [
    "PhysicalTherapy",
    "Geriatric",
    "Palliative",
    "Rehabilitation",
    "PainManagement",
  ],
  availableService: {
    "@type": "MedicalTherapy",
    name: "Specialist rehabilitation and physiotherapy",
  },
  paymentAccepted: [
    "Cash",
    "Mobile money (MTN MoMo / Airtel Money)",
    "Major Ugandan medical insurers",
  ],
  priceRange: "$$",
  isAcceptingNewPatients: true,
  sameAs: site.sameAs,
  knowsLanguage: ["en", "lg"],
});

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href,
    })),
  };
}

/** Per-service page: a MedicalTherapy node wired back to the clinic node. */
export function serviceSchema(service: Service) {
  return clean({
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${site.url}/services/${service.slug}#webpage`,
    name: service.seo.title,
    description: service.seo.description,
    url: `${site.url}/services/${service.slug}`,
    inLanguage: "en",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    dateModified: "2026-08-25",
    primaryPublication: {
      "@type": "MedicalOrganization",
      name: site.name,
    },
    mainEntity: {
      "@type": "MedicalTherapy",
      name: service.name,
      description: service.description,
      procedureType: "Rehabilitation",
      provider: { "@id": `${site.url}/#organization` },
      audience: {
        "@type": "MedicalPatient",
        name: service.whoFor.join(". "),
      },
      possibleTreatment: service.treats.map((t) => ({
        "@type": "MedicalProcedure",
        name: t,
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book an assessment",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/book`,
        actionPlatform: "https://schema.org/DesktopWebPlatform",
      },
      result: { "@type": "Reservation", name: "Appointment request" },
    },
  });
}

/** FAQPage node — the /faqs page and every service page had the Q&A rendered but never declared. */
export function faqSchema(items: { q: string; a: string }[], baseUrl = site.url) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
    ...(baseUrl ? { url: baseUrl } : {}),
  };
}

/** ItemList of every specialty — declared on the /services hub page. */
export function itemListSchema(items: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Stragenic Clinic International — specialties",
    numberOfItems: items.length,
    itemListElement: items.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/services/${service.slug}`,
      name: service.name,
    })),
  };
}

/** Site-wide WebSite node, declared once in the root layout. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: "Specialist rehabilitation, trauma, senior and palliative care in Kampala, Uganda.",
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#organization` },
};
