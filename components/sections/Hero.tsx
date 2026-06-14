"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";

const { hero, business } = siteConfig;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative scroll-mt-16 overflow-hidden bg-background"
    >
      <span aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-[120px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-secondary/30 blur-[130px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24">
        <Reveal>
          {hero.eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_2px_var(--primary)]" />
              {t(hero.eyebrow)}
            </span>
          )}
          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.04] tracking-tight text-foreground md:text-6xl">
            <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
              {t(hero.title)}
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/70 md:text-lg">
            {t(hero.subtitle)}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton label={t(hero.ctaText)} />
            <a
              href="#portfolio"
              className="inline-flex h-12 items-center justify-center rounded-full border border-secondary/40 px-6 text-sm font-bold text-secondary transition-colors hover:bg-secondary/10"
            >
              {t(ui.hero.secondaryCta)}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[340px]">
          <span
            aria-hidden
            className="absolute -inset-4 -rotate-6 rounded-[2.5rem] bg-gradient-to-br from-primary/40 to-secondary/40 blur-xl"
          />
          <div className="relative aspect-square w-full rotate-2 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_0_60px_-15px_rgba(255,90,31,0.5)]">
            <Image
              src={business.logo!}
              alt={business.name}
              fill
              priority
              sizes="(max-width: 768px) 80vw, 340px"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden
            className="absolute -bottom-3 -left-3 rounded-2xl border border-secondary/40 bg-background/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary backdrop-blur"
          >
            No rules · No limits
          </span>
        </Reveal>
      </div>
    </section>
  );
}
