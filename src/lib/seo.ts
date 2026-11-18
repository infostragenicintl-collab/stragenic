import { site, absoluteUrl } from "./site";

/**
 * One meta builder for every route. Previously each route hand-rolled its own
 * list, which is why the site had no canonical tags, no og:image anywhere, and
 * inconsistent twitter:card values. Build it once, get it everywhere.
 */

export type SeoKind = "website" | "article";

export interface SeoOptions {
  /** Page title, without the brand suffix — it is appended automatically. */
  title: string;
  description: string;
  /** Route path, e.g. "/services/physiotherapy". Powers <link rel=canonical>. */
  path: string;
  /** Absolute URL or imported asset. Falls back to the branded social card. */
  image?: string | undefined;
  imageAlt?: string | undefined;
  kind?: SeoKind | undefined;
  /** "noindex" for internal/utility pages that should never enter the index. */
  noindex?: boolean | undefined;
  published?: string | undefined;
  modified?: string | undefined;
}

const BRAND_SUFFIX = "Stragenic Clinic International";

export function pageTitle(title: string) {
  const clean = title.trim();
  if (clean.toLowerCase() === BRAND_SUFFIX.toLowerCase()) return clean;
  return clean.includes(BRAND_SUFFIX) ? clean : `${clean} | ${BRAND_SUFFIX}`;
}

export function seoMeta({
  title,
  description,
  path,
  image,
  imageAlt = `${site.name} — specialist rehabilitation in Kampala`,
  kind = "website",
  noindex = false,
  published,
  modified,
}: SeoOptions) {
  const fullTitle = pageTitle(title);
  const url = absoluteUrl(path);
  // Vite hands back a rooted path for imported assets (/assets/hero-….jpg, or
  // /src/… in dev). Crawlers ignore a relative og:image, so make it absolute.
  const raw = image ?? site.ogImage;
  const ogImage = /^https?:\/\//i.test(raw)
    ? raw
    : absoluteUrl(raw.startsWith("/") ? raw : `/${raw}`);

  const meta = [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "author", content: site.name },
    noindex
      ? { name: "robots", content: "noindex, nofollow" }
      : { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },

    { property: "og:site_name", content: site.name },
    { property: "og:type", content: kind === "article" ? "article" : "website" },
    { property: "og:locale", content: "en_UG" },
    { property: "og:url", content: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: imageAlt },

    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: site.twitterSite },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ].filter(Boolean) as Record<string, string>[];

  if (kind === "article") {
    if (published) meta.push({ property: "article:published_time", content: published });
    if (modified) meta.push({ property: "article:modified_time", content: modified });
  }

  return {
    meta,
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en-ug", href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
    ],
  };
}

/** Last-modified stamp for the statically authored pages, in ISO date form. */
export const SITE_LAST_MODIFIED = "2026-08-25";
