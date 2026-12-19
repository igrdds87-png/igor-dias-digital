"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { StudioProject } from "@/data/projects";
import { projects, STUDIO_ASSETS } from "@/data/projects";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";
import { ProjectGenericCase } from "@/components/ProjectGenericCase";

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
      <section className="section-shell pt-28 pb-14 sm:pt-32 sm:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#17191C] hover:text-[#A58D68] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#A58D68]" />
            <span>Voltar aos projetos</span>
          </Link>
          <span>
            {project.number} / {String(projects.length).padStart(2, "0")} ·{" "}
            {project.category}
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
                style={{ color: "#F4F2ED" }}
                className="inline-flex items-center gap-2 rounded-full bg-[#17191C] !text-[#F4F2ED] px-5 py-2.5 text-sm font-medium hover:bg-[#A58D68] transition-colors"
              >
                <span>Explorar projeto original</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            )}
          </div>
        </div>

        <div className="pb-10">
          {project.id === "cejusc" && <CejuscCaseStudy />}
          {project.id === "meridian" && <MeridianDemo />}
          {project.id === "paes" && <PaesDemo />}
          {project.id === "lidimoda" && <LidimodaDemo />}
          {(project.id === "marcus" ||
            project.id === "certidoes" ||
            project.id === "milklandia") && (
            <ProjectGenericCase project={project} />
          )}
        </div>

        <div className="pt-10 border-t border-[#DDDAD1] flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/projetos/${previous.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDDAD1] px-5 py-2.5 text-sm font-medium text-[#17191C] hover:border-[#17191C] transition-colors"
          >
            <span>← {previous.number} · {previous.title}</span>
          </Link>
          <Link
            href={`/projetos/${next.slug}`}
            style={{ color: "#F4F2ED" }}
            className="inline-flex items-center gap-2 rounded-full bg-[#17191C] !text-[#F4F2ED] px-5 py-2.5 text-sm font-medium hover:bg-[#A58D68] transition-colors"
          >
            <span>{next.number} · {next.title}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </section>
    </main>
  );
}
