import { siteConfig } from "@/config/site.config";
import type { PortfolioProject } from "@/config/site.types";

export function findProjectBySlug(slug: string): PortfolioProject | undefined {
  return siteConfig.portfolio.projects.find((project) => project.slug === slug);
}
