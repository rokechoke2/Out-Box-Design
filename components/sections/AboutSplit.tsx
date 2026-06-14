"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { about } = siteConfig;

export function AboutSplit() {
  const { t } = useLanguage();

  return (
    <Section id="about" stacked className="overflow-hidden bg-surface">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-secondary/20 blur-[120px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-primary/20 blur-[120px]"
      />

      {about.image && (
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_0_60px_-25px_rgba(255,90,31,0.7)]">
            <div className="relative aspect-[2111/432] w-full">
              <Image
                src={about.image}
                alt={t(about.title)}
                fill
                sizes="(max-width: 768px) 92vw, 72rem"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      )}

      <div className="relative mt-10 grid items-start gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-4">
            {t(about.body).map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-foreground/70 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {about.highlights && about.highlights.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
              {about.highlights.map((highlight, index) => (
                <div
                  key={highlight.value}
                  className="rounded-2xl border border-white/10 bg-background p-4 text-center md:flex md:items-center md:gap-4 md:text-left"
                >
                  <dt
                    className={`font-heading text-2xl font-bold md:text-3xl ${
                      index % 2 === 0 ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {highlight.value}
                  </dt>
                  <dd className="mt-1 text-xs text-foreground/60 md:mt-0 md:text-sm">
                    {t(highlight.label)}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
