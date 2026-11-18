import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Menu, Phone } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services, site } from "@/lib/site";
import { SiteButton } from "./button";
import sciLogo from "@/assets/sci_logo.png";

const aboutLinks = [
  {
    to: "/about",
    label: "About Stragenic",
    desc: "Years of specialist rehabilitation in Kampala — who we are and how we work.",
  },
  {
    to: "/patient-journey",
    label: "Patient Journey",
    desc: "Exactly what happens from your first call to your final review. No unknowns.",
  },
  {
    to: "/stories",
    label: "Patient Stories",
    desc: "Real outcomes, published with the written consent of the people who lived them.",
  },
];

function MegaLink({
  to,
  label,
  desc,
  index,
}: {
  to: string;
  label: string;
  desc: string;
  index?: string;
}) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          to={to}
          className="group block rounded-xl border-2 border-transparent p-4 transition-all duration-200 hover:border-ink hover:bg-card hover:shadow-brutal-sm focus-visible:border-ink focus-visible:bg-card"
        >
          <span className="flex items-baseline gap-2">
            {index ? <span className="eyebrow text-[0.65rem] text-primary">{index}</span> : null}
            <span className="font-display text-base font-semibold text-ink group-hover:text-primary">
              {label}
            </span>
          </span>
          <span className="mt-1.5 block text-sm leading-snug text-muted-foreground">{desc}</span>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

function Logo() {
  return (
    <Link
      to="/"
      className="group flex items-center"
      aria-label="Stragenic Clinic International — home"
    >
      <img
        src={sciLogo}
        alt="Stragenic Clinic International"
        className="h-25 w-auto max-w-[12rem] object-contain transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="glass-cream sticky top-0 z-50 border-b-2 border-ink">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        {/* Desktop mega menu */}
        <NavigationMenu className="hidden lg:flex" aria-label="Primary">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger className="h-10 rounded-xl border-2 border-transparent bg-transparent px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink hover:border-ink hover:bg-card data-[state=open]:border-ink data-[state=open]:bg-card">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(92vw,880px)] rounded-2xl bg-card/95 p-5">
                  <p className="eyebrow px-4 pb-3 text-muted-foreground">
                    Five specialties — one rehabilitation team
                  </p>
                  <ul className="grid grid-cols-2 gap-1 lg:grid-cols-3">
                    {services.map((s, i) => (
                      <MegaLink
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        label={s.shortName}
                        desc={s.navDescription}
                        index={`0${i + 1}`}
                      />
                    ))}
                    <li>
                      <NavigationMenuLink asChild>
                        <Link
                          to="/services"
                          className="group flex h-full flex-col justify-between rounded-xl border-2 border-ink bg-primary p-4 text-primary-foreground shadow-brutal-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-brutal"
                        >
                          <span className="font-display text-base font-semibold">
                            Compare all specialties
                          </span>
                          <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.18em]">
                            View services
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                              aria-hidden
                            />
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-ink/25 bg-sand/60 px-4 py-3">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-ink">Not sure where to start?</span> See
                      the patient journey, or talk to a care coordinator.
                    </p>
                    <div className="flex items-center gap-4 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
                      <Link
                        to="/patient-journey"
                        className="text-primary underline-offset-4 hover:underline"
                      >
                        Patient journey
                      </Link>
                      <a
                        href={site.phoneHref}
                        className="inline-flex items-center gap-1.5 text-ink underline-offset-4 hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="h-10 rounded-xl border-2 border-transparent bg-transparent px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink hover:border-ink hover:bg-card data-[state=open]:border-ink data-[state=open]:bg-card">
                About
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="w-[min(92vw,560px)] rounded-2xl bg-card/95 p-5">
                  <p className="eyebrow px-4 pb-3 text-muted-foreground">
                    The clinic behind the care
                  </p>
                  <ul className="grid gap-1 sm:grid-cols-2">
                    {aboutLinks.map((l) => (
                      <MegaLink key={l.to} to={l.to} label={l.label} desc={l.desc} />
                    ))}
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/resources"
                  className="inline-flex h-10 items-center rounded-xl border-2 border-transparent px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-card"
                >
                  Insights
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/faqs"
                  className="inline-flex h-10 items-center rounded-xl border-2 border-transparent px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-card"
                >
                  FAQs
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/contact"
                  className="inline-flex h-10 items-center rounded-xl border-2 border-transparent px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-card"
                >
                  Contact
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 font-mono text-[0.8rem] font-medium tracking-wide text-ink underline-offset-4 hover:text-primary hover:underline xl:inline-flex"
            aria-label={`Call Stragenic on ${site.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phone}
          </a>
          <SiteButton href="/book" size="sm" className="hidden md:inline-flex">
            Book a Consultation
          </SiteButton>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border-2 border-ink bg-card shadow-brutal-sm lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-ink" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(92vw,380px)] border-l-2 border-ink bg-cream p-0"
            >
              <SheetHeader className="border-b-2 border-ink bg-sand/60 px-6 py-5">
                <SheetTitle className="font-display text-xl text-ink">
                  Stragenic<span className="text-primary">.</span>
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex h-[calc(100%-4.5rem)] flex-col overflow-y-auto px-6 py-6"
                aria-label="Mobile"
              >
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="services" className="border-b-2 border-ink/10">
                    <AccordionTrigger className="py-4 font-display text-lg font-semibold text-ink hover:no-underline">
                      Services
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <ul className="space-y-1">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to="/services/$slug"
                              params={{ slug: s.slug }}
                              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[1rem] text-ink transition-colors hover:bg-sand"
                            >
                              {s.name}
                              <ChevronRight className="h-4 w-4 text-primary" aria-hidden />
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            to="/services"
                            className="mt-1 flex items-center justify-between rounded-lg bg-sand px-3 py-2.5 font-medium text-primary"
                          >
                            All services
                            <ArrowRight className="h-4 w-4" aria-hidden />
                          </Link>
                        </li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="about" className="border-b-2 border-ink/10">
                    <AccordionTrigger className="py-4 font-display text-lg font-semibold text-ink hover:no-underline">
                      About
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <ul className="space-y-1">
                        {aboutLinks.map((l) => (
                          <li key={l.to}>
                            <Link
                              to={l.to}
                              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[1rem] text-ink transition-colors hover:bg-sand"
                            >
                              {l.label}
                              <ChevronRight className="h-4 w-4 text-primary" aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                <Link
                  to="/resources"
                  className="border-b-2 border-ink/10 py-4 font-display text-lg font-semibold text-ink"
                >
                  Insights
                </Link>
                <Link
                  to="/faqs"
                  className="border-b-2 border-ink/10 py-4 font-display text-lg font-semibold text-ink"
                >
                  FAQs
                </Link>
                <Link
                  to="/contact"
                  className="border-b-2 border-ink/10 py-4 font-display text-lg font-semibold text-ink"
                >
                  Contact
                </Link>
                <div className="mt-auto space-y-3 pt-6">
                  <SiteButton href="/book" className="w-full">
                    Book a Consultation
                  </SiteButton>
                  <div className="flex gap-3">
                    <SiteButton
                      href={site.phoneHref}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      external
                    >
                      Call
                    </SiteButton>
                    <SiteButton
                      href={site.whatsapp}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      external
                    >
                      WhatsApp
                    </SiteButton>
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
