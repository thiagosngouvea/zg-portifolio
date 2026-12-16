import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectPageClient } from "@/components/ProjectPageClient";

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Projeto não encontrado — Zózimo Guilherme" };
  }
  return {
    title: `${project.title} — Zózimo Guilherme`,
    description: project.tagline.pt,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PORTFOLIO_DATA.projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PORTFOLIO_DATA.projects[idx];
  const prevProject =
    PORTFOLIO_DATA.projects[(idx - 1 + PORTFOLIO_DATA.projects.length) % PORTFOLIO_DATA.projects.length];
  const nextProject =
    PORTFOLIO_DATA.projects[(idx + 1) % PORTFOLIO_DATA.projects.length];

  return (
    <ProjectPageClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
