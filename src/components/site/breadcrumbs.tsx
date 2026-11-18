import { Link } from "@tanstack/react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { JsonLd } from "./json-ld";
import { breadcrumbSchema } from "./json-ld-data";
import { absoluteUrl } from "@/lib/site";
import { Fragment } from "react";

export interface Crumb {
  label: string;
  to?: string;
}

/**
 * Breadcrumbs on every inner page — reinforcing that the visitor is inside a
 * specialist rehabilitation site, with BreadcrumbList structured data.
 * URLs are derived from the canonical site origin, so the trail can never
 * disagree with the sitemap or the canonical tag again.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: { label: string; href: string }[] = [{ label: "Home", href: absoluteUrl("/") }];
  let path = "";
  for (const item of items) {
    if (item.to) {
      path = item.to;
      trail.push({ label: item.label, href: absoluteUrl(item.to) });
    } else {
      trail.push({ label: item.label, href: absoluteUrl(path || "/") });
    }
  }

  return (
    <div className="mb-8">
      <Breadcrumb>
        <BreadcrumbList className="eyebrow tracking-[0.14em]">
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
                Home
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {items.map((item, i) => (
            <Fragment key={`${item.label}-${i}`}>
              <BreadcrumbSeparator aria-hidden />
              <BreadcrumbItem>
                {item.to && i < items.length - 1 ? (
                  <BreadcrumbLink asChild>
                    <Link
                      to={item.to}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="text-ink">{item.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <JsonLd data={breadcrumbSchema(trail)} />
    </div>
  );
}
