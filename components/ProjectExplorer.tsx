"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import {
  projects,
  STUDIO_ASSETS,
  type ProjectId,
  type StudioProject,
} from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";
import { ProjectWindow } from "@/components/ProjectWindow";

const PROJECT_PREVIEW_IMAGE: Record<ProjectId, string> = {
  cejusc: STUDIO_ASSETS.cejuscSlide1,
  meridian: STUDIO_ASSETS.meridianHome,
  paes: "/images/paes-cover.jpg",
  lidimoda: STUDIO_ASSETS.lidimodaPoster,
};

const PROJECT_SCOPE_PILLS: Record<ProjectId, string[]> = {
  cejusc: ["Sistema sob medida", "Automação jurídica"],
  meridian: ["Aplicação web", "Projeto autoral"],
  paes: ["Site institucional", "Qualificação comercial"],
  lidimoda: ["Loja virtual", "E-commerce 24h"],
};

export function ProjectExplorer() {
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(
    null
  );
  const [paesExpanded, setPaesExpanded] = useState(false);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !paesExpanded) {
        setSelectedProject(null);
      }
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (!paesExpanded) {
        document.body.classList.remove("modal-open");
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, paesExpanded]);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="bg-[#F5F4F0] text-[#141413] py-24 sm:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                Projetos selecionados
              </p>
              <h2
                id="projects-title"
                className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141413]"
              >
                Trabalho real, em uso<span className="text-[#0047FF]">.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5B56] max-w-md">
              Quatro projetos reais que mostram como problemas de rotina e
              negócio viram soluções práticas.
            </p>
          </div>
        </Reveal>

        {/* Ramotion-inspired Editorial 2-Column Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <article
                aria-labelledby={`proj-${project.id}-title`}
                className="group flex flex-col gap-5"
              >
                {/* Large Visual Preview Container with Soft Hover Zoom */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Ver mais sobre o projeto ${project.title}`}
                  className="block w-full text-left aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE7DF] border border-[#DCD8CE] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0047FF]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_PREVIEW_IMAGE[project.id]}
                    alt={`Prévia visual do projeto ${project.title}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                {/* Editorial Details Below Image */}
                <div className="space-y-3 px-0.5">
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      id={`proj-${project.id}-title`}
                      className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#141413]"
                    >
                      {project.title}
                    </h3>

                    {project.originalUrl && (
                      <a
                        href={project.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir site publicado de ${project.title}`}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#5C5B56] hover:text-[#0047FF] transition-colors shrink-0"
                      >
                        <span>Site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#5C5B56]">
                    {project.shortDescription}
                  </p>

                  {/* Discreet Scope Pills + Clean Case Trigger */}
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {PROJECT_SCOPE_PILLS[project.id].map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full bg-[#EAE7DF] border border-[#DCD8CE] px-3 py-1 text-[11px] font-medium text-[#5C5B56]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors cursor-pointer"
                    >
                      <span>Ver mais sobre o projeto</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#141413]/75 backdrop-blur-md"
        >
          <div className="w-full max-w-[1120px] max-h-[calc(100dvh-24px)] sm:max-h-[calc(100dvh-48px)] bg-[#F5F4F0] text-[#141413] rounded-2xl border border-[#DCD8CE] shadow-[0_30px_90px_rgba(20,20,19,0.35)] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DCD8CE] bg-[#EAE7DF]/70 px-5 sm:px-8 py-4 sm:py-5 shrink-0">
              <div className="space-y-1 min-w-0">
                <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#0047FF]">
                  {selectedProject.category}
                </span>
                <div className="flex items-center gap-3">
                  {selectedProject.id === "meridian" && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={STUDIO_ASSETS.meridianLogo}
                      alt="Logomarca oficial da Meridian"
                      className="h-8 w-8 rounded-lg object-contain shrink-0"
                    />
                  )}
                  <div>
                    <h3
                      id="project-modal-title"
                      className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#141413]"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-[#5C5B56]">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="btn-outline-pill !py-2 !px-3.5 !text-xs shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Fechar</span>
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
              <div className="space-y-4 max-w-3xl">
                <p className="text-sm sm:text-[15px] leading-[1.8] text-[#141413]">
                  {selectedProject.fullDescription}
                </p>

                {selectedProject.id === "cejusc" && (
                  <p className="text-xs leading-relaxed text-[#5C5B56] border-l-2 border-[#0047FF] pl-3.5">
                    Apresentação visual segura da tela inicial. Nenhum dado
                    processual, nome ou documento real é exposto.
                  </p>
                )}
              </div>

              <div>
                {selectedProject.id === "cejusc" && <CejuscCaseStudy />}
                {selectedProject.id === "meridian" && <MeridianDemo />}
                {selectedProject.id === "paes" && (
                  <PaesDemo onExpand={() => setPaesExpanded(true)} />
                )}
                {selectedProject.id === "lidimoda" && <LidimodaDemo />}
              </div>
            </div>
          </div>
        </div>
      )}

      <ProjectWindow
        isOpen={paesExpanded}
        onClose={() => setPaesExpanded(false)}
      />
    </section>
  );
}
