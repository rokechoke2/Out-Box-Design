"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import type { Offering } from "@/config/site.types";
import { ui } from "@/config/i18n";
import { useLanguage } from "@/hooks/useLanguage";
import { offeringSlug } from "@/lib/slug";
import {
  BrandIcon,
  CoverIcon,
  IdentityIcon,
  SocialIcon,
} from "@/components/ui/icons";

const serviceIcons: Record<string, ComponentType<{ className?: string }>> = {
  cover: CoverIcon,
  social: SocialIcon,
  identity: IdentityIcon,
  brand: BrandIcon,
};

export function ServiceCard({ item, index = 0 }: { item: Offering; index?: number }) {
  const { t } = useLanguage();
  const Icon = item.icon ? serviceIcons[item.icon] : undefined;
  const accent = index % 2 === 0 ? "primary" : "secondary";
  const isPrimary = accent === "primary";

  return (
    <Link
      href={`/oferta/${offeringSlug(item)}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface p-6 transition-colors hover:border-white/25 md:p-8"
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100 ${
          isPrimary ? "bg-primary/20" : "bg-secondary/20"
        } opacity-0`}
      />

      <div className="flex items-center justify-between">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
            isPrimary
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-secondary/40 bg-secondary/10 text-secondary"
          }`}
        >
          {Icon && <Icon className="h-6 w-6" />}
        </span>
        <span
          className={`font-heading text-2xl font-bold ${
            isPrimary ? "text-primary/30" : "text-secondary/30"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 font-heading text-xl font-bold text-foreground group-hover:underline md:text-2xl">
        {t(item.name)}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/65 md:text-base">
        {t(item.description)}
      </p>

      <span
        className={`mt-6 inline-flex items-center gap-1.5 text-sm font-bold transition-all duration-300 group-hover:gap-2.5 ${
          isPrimary ? "text-primary" : "text-secondary"
        }`}
      >
        {t(ui.offerings.viewMore)}
        <span aria-hidden>→</span>
      </span>
    </Link>
  );
}
