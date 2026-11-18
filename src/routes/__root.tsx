import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import faviconUrl from "@/assets/ogg.png";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { MobileCtaBar } from "@/components/site/mobile-cta-bar";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/components/site/json-ld-data";
import { JsonLd } from "@/components/site/json-ld";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Try our services, or call the clinic on{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline">
            {site.phone}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Our specialties
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          If you need us now, call{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline">
            {site.phone}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Sets `data-reveal` before first paint so scroll-reveal wrappers are allowed
 * to hide their content. Without it, .reveal elements render fully visible —
 * so a blocked or failed bundle never leaves a patient looking at a blank page
 * (and crawlers never index an above-the-fold of opacity:0).
 */
const REVEAL_GUARD = `document.documentElement.setAttribute('data-reveal','on')`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${site.name} | Specialist Rehabilitation, Kampala` },
      {
        name: "description",
        content:
          "Specialist rehabilitation in Kampala — physiotherapy, trauma management, geriatric & senior care, palliative care and the Back Pain Clinic.",
      },
      { name: "author", content: site.name },
      { name: "theme-color", content: "#0E7C7B" },
      { name: "format-detection", content: "telephone=no" },
      { name: "mobile-web-app-capable", content: "yes" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: "en_UG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: site.twitterSite },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Archivo:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      { rel: "icon", href: faviconUrl, type: "image/png" },
      // No canonical here: every route now declares its own through seoMeta, and
      // a root-level tag would point every page at the homepage.
    ],
    // Rendered in <head> so the flag lands before the first paint.
    scripts: [{ children: REVEAL_GUARD }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-UG">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Keyboard users land in the page body, not in the 12-item mega menu. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border-2 focus:border-ink focus:bg-amber focus:px-5 focus:py-3 focus:font-semibold focus:text-ink focus:shadow-brutal-sm"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="flex-1 pb-16 md:pb-0">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
      <MobileCtaBar />
      <Toaster />
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
    </div>
  );
}
