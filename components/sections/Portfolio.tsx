"use client";

import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/config/site.types";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { portfolio } = siteConfig;
const [featured, ...rest] = portfolio.projects;

function ProjectCard({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <Link
      href={`/proyecto/${project.slug}`}
      className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-surface transition-colors hover:border-primary/60"
    >
      <div
        className={`relative w-full overflow-hidden ${
          featured ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.name} — ${t(project.category)}`}
          fill
          sizes={featured ? "(max-width: 768px) 92vw, 72rem" : "(max-width: 768px) 92vw, 36rem"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"
        />
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 ${
          featured ? "p-6 md:p-8" : "p-5"
        }`}
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-secondary">
            {t(project.category)}
          </span>
          <h3
            className={`mt-1 font-heading font-bold text-foreground ${
              featured ? "text-3xl md:text-4xl" : "text-2xl"
            }`}
          >
            {project.name}
          </h3>
          {featured && (
            <p className="mt-2 max-w-md text-sm text-foreground/70 md:text-base">
              {t(project.summary)}
            </p>
          )}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-transform duration-300 group-hover:translate-x-1">
          {t(ui.portfolio.viewProject)}
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-background">
      <SectionHeading
        eyebrow={portfolio.eyebrow}
        title={portfolio.title}
        subtitle={portfolio.subtitle}
      />

      <div className="mt-12 space-y-6">
        {featured && (
          <Reveal>
            <ProjectCard project={featured} featured />
          </Reveal>
        )}

        {rest.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
