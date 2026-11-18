import { Link } from "@tanstack/react-router";
import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { siteButtonVariants } from "./button-variants";

type SiteButtonProps = {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
} & VariantProps<typeof siteButtonVariants>;

export function SiteButton({
  children,
  href,
  className,
  variant,
  size,
  external,
  ariaLabel,
}: SiteButtonProps) {
  const classes = cn(siteButtonVariants({ variant, size }), className);
  if (external) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
