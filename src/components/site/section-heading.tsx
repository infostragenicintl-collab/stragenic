import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-2.5 text-primary", className)}>
      <span aria-hidden className="inline-block h-2.5 w-2.5 border-2 border-ink bg-amber" />
      {children}
    </p>
  );
}

/**
 * `as` lets a page lead use this component as its real, visible <h1>.
 * Several pages previously paired a `sr-only` h1 with an h2 heading, which
 * meant the primary keyword sat invisible to users and the visible headline
 * carried no heading weight at all.
 */
export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  dark = false,
  className,
  as: Heading = "h2",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  as?: ElementType;
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow className={cn(align === "center" && "justify-center", dark && "text-teal-glow")}>
        {eyebrow}
      </Eyebrow>
      <Heading id={id} className={cn("display-2 mt-4", dark ? "text-cream" : "text-ink")}>
        {title}
      </Heading>
      {copy ? (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            dark ? "text-cream/75" : "text-muted-foreground",
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
