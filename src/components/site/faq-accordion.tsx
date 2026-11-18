import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Accordions for FAQs and summarised content — keyboard navigable,
 * neo-brutalist cards with modular index numbers.
 */
export function FaqAccordion({
  items,
  className,
  idPrefix = "faq",
}: {
  items: FaqItem[];
  className?: string;
  idPrefix?: string;
}) {
  return (
    <Accordion type="single" collapsible className={cn("w-full", className)}>
      {items.map((item, i) => (
        <AccordionItem
          key={`${idPrefix}-${i}`}
          value={`${idPrefix}-${i}`}
          className="mb-4 rounded-2xl border-2 border-ink bg-card px-5 transition-all duration-200 last:mb-0 data-[state=open]:shadow-brutal-sm sm:px-7"
        >
          <AccordionTrigger className="gap-4 py-5 text-left font-display text-lg font-semibold leading-snug text-ink hover:no-underline sm:text-xl">
            <span className="flex items-baseline gap-4">
              <span className="eyebrow shrink-0 text-[0.68rem] text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.q}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 pl-0 text-base leading-relaxed text-muted-foreground sm:pl-[3.1rem]">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
