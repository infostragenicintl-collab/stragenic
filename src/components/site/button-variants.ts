import { cva } from "class-variance-authority";

export const siteButtonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "rounded-xl border-2 border-ink bg-primary px-6 py-3 text-base text-primary-foreground shadow-brutal-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-0 active:translate-y-0 active:shadow-none",
        amber:
          "rounded-xl border-2 border-ink bg-amber px-6 py-3 text-base font-semibold text-ink shadow-brutal-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-0 active:translate-y-0 active:shadow-none",
        outline:
          "rounded-xl border-2 border-ink bg-transparent px-6 py-3 text-base text-ink hover:bg-sand",
        "outline-cream":
          "rounded-xl border-2 border-cream/80 bg-transparent px-6 py-3 text-base text-cream hover:bg-cream/10",
        glass: "glass rounded-xl px-6 py-3 text-base font-medium text-ink hover:bg-white/80",
        quiet:
          "rounded-xl bg-secondary px-5 py-2.5 text-base text-secondary-foreground hover:bg-sand-deep",
      },
      size: {
        default: "",
        sm: "px-4 py-2 text-sm rounded-lg",
        lg: "px-8 py-4 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);
