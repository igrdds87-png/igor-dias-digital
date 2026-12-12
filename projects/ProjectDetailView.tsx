"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { StudioProject } from "@/data/projects";
import { STUDIO_ASSETS, projects, projectPresentation } from "@/data/projects";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";

interface ProjectDetailViewProps {
  project: StudioProject;
  previous: StudioProject;
  next: StudioProject;
}

export function ProjectDetailView({
  project,
  previous,
  next,
}: ProjectDetailViewProps) {
  return (
    <main id="conteudo-principal" className="bg-[#F4F2ED] text-[#17191C]">
      <section className="section-shell py-14 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#17191C] hover:text-[#A58D68] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#A58D68]" />
            <span>Voltar aos projetos</span>
          </Link>
          <span>
            {project.number} / {String(projects.length).padStart(2, "0")} · {project.category}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end py-12">
          <div className="lg:col-span-6 space-y-4">
            {project.id === "meridian" ? (
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STUDIO_ASSETS.meridianLogo}
                  alt="Logomarca oficial da Meridian"
                  className="h-12 w-12 rounded-lg object-contain shrink-0"
                />
                <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[0.05em] text-[#17191C]">
                  {project.title}
                </h1>
              </div>
            ) : (
              <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#17191C]">
                {project.title}
              </h1>
            )}
            <p className="text-sm font-medium text-[#858580]">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm sm:text-[15px] leading-[1.8] text-[#555652]">
              {project.description}
            </p>
            {project.originalUrl && (
              <a
                href={project.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Explorar projeto original</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="case-facts">
  <article><span className="eyebrow">{projectPresentation[project.id].kind}</span><h2>O problema</h2><p>{project.origin}</p></article>
  <article><h2>A solução</h2><p>{project.solution}</p></article>
  <article><h2>Funcionalidades</h2><ul>{projectPresentation[project.id].features.map(feature => <li key={feature}>{feature}</li>)}</ul></article>
</div>
<div className="pb-10">
          {project.id === "cejusc" && <CejuscCaseStudy />}
          {project.id === "meridian" && <MeridianDemo />}
          {project.id === "paes" && <PaesDemo />}
          {project.id === "lidimoda" && <LidimodaDemo />}
        </div>

        <div className="pt-10 border-t border-[#DDDAD1] flex flex-wrap items-center justify-between gap-4">
          <Link href={`/projetos/${previous.slug}`} className="btn-outline">
            <span>← {previous.number} · {previous.title}</span>
          </Link>
          <Link href={`/projetos/${next.slug}`} className="btn-primary">
            <span>{next.number} · {next.title}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
