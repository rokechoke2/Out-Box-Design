"use client";

import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/config/site.types";
import { siteConfig } from "@/config/site.config";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { BehanceIcon, WhatsAppIcon } from "@/components/ui/icons";

const { business } = siteConfig;

export function PortfolioDetail({ project }: { project: PortfolioProject }) {
  const { t } = useLanguage();

  const images = [project.image, ...(project.gallery ?? [])];
  const whatsappMessage = t(ui.portfolioDetail.whatsappMessage).replace(
    "{project}",
    project.name,
  );
  const whatsappHref = buildWhatsAppLink(business.whatsapp, whatsappMessage);

  return (
    <section className="relative overflow-hidden">
      <span
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/20 blur-[130px]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-12 md:px-8 md:py-16">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-opacity hover:opacity-70"
        >
          <span aria-hidden>←</span>
          {t(ui.portfolioDetail.back)}
        </Link>

        <div className="mt-8 max-w-2xl">
          <span className="inline-flex rounded-full border border-secondary/40 bg-secondary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-secondary">
            {t(project.category)}
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            {t(project.summary)}
          </p>
        </div>

        <div className="mt-10 space-y-4 border-l-2 border-primary/40 pl-5">
          <h2 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-primary">
            {t(ui.portfolioDetail.challenge)}
          </h2>
          {t(project.body).map((paragraph, index) => (
            <p
              key={index}
              className="max-w-2xl text-base leading-relaxed text-foreground/75 md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-secondary">
            {t(ui.portfolioDetail.gallery)}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {images.map((src, index) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-2xl border border-white/10 bg-surface ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full ${
                    index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${project.name} — ${index + 1}`}
                    fill
                    sizes={index === 0 ? "(max-width: 768px) 92vw, 64rem" : "(max-width: 768px) 92vw, 32rem"}
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
          >
            <BehanceIcon className="h-5 w-5" />
            {t(ui.portfolioDetail.behance)}
          </a>
        )}

        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-primary p-8 text-primary-foreground md:p-10">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            {t(ui.portfolioDetail.ctaTitle)}
          </h2>
          <p className="mt-3 max-w-xl text-base text-primary-foreground/80">
            {t(ui.portfolioDetail.ctaText)}
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(ui.whatsapp.aria)}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0a0f] px-7 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
            {t(ui.portfolioDetail.cta)}
          </a>
        </div>
      </div>
    </section>
  );
}
