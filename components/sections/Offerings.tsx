"use client";

import type { ComponentType } from "react";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import type { Offering } from "@/config/site.types";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { useDragScroll } from "@/hooks/useDragScroll";

const { offerings } = siteConfig;
const Card: ComponentType<{ item: Offering; index?: number }> =
  offerings.kind === "products" ? ProductCard : ServiceCard;

export function Offerings() {
  const { t } = useLanguage();
  const scrollRef = useDragScroll<HTMLDivElement>();

  return (
    <Section id="offerings" stacked className="bg-surface">
      <SectionHeading
        eyebrow={{ es: "Qué hacemos", en: "What we do" }}
        title={offerings.title}
        subtitle={offerings.subtitle}
      />

      <div
        ref={scrollRef}
        className="mt-10 -mx-6 flex snap-x snap-proximity scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 select-none md:mx-auto md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:scroll-px-0 md:cursor-auto md:select-auto cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {offerings.items.map((item, index) => (
          <Reveal
            key={item.name.es}
            delay={index * 0.05}
            className="h-full w-[78vw] shrink-0 snap-start sm:w-[48vw] md:w-auto"
          >
            <Card item={item} index={index} />
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          {t(ui.offerings.viewAll)}
        </button>
      </div>
    </Section>
  );
}
