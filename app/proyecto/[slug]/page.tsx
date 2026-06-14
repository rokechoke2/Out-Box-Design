import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site.config";
import { findProjectBySlug } from "@/lib/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { PortfolioDetail } from "@/components/sections/PortfolioDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteConfig.portfolio.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) return {};
  const locale = siteConfig.site.defaultLocale;
  return {
    title: `${project.name} — ${siteConfig.business.name}`,
    description: project.summary[locale],
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main>
        <PortfolioDetail project={project} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
