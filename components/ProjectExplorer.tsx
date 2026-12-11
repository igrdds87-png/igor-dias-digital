"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { projects, STUDIO_ASSETS, type StudioProject } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";
import { ProjectWindow } from "@/components/ProjectWindow";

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
      className="bg-[#F4F2ED] text-[#17191C] py-24 sm:py-32 border-t border-[#DDDAD1]"
    >
      <div className="section-shell">
        {/* Section Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <span className="text-[#A58D68]">02 / TRABALHOS SELECIONADOS</span>
          <span>ORDEM CRONOLÓGICA · 01 — 04</span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-12 pb-14">
            <div className="lg:col-span-7">
              <h2
                id="projects-title"
                className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]"
              >
                Trabalhos selecionados<span className="text-[#A58D68]">.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm leading-relaxed text-[#858580] max-w-md lg:ml-auto">
                Quatro projetos reais que mostram como problemas de rotina e
                negócio viram soluções práticas.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Compact Closed Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <article
                aria-labelledby={`proj-${project.id}-title`}
                className="h-full border border-[#DDDAD1] bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[#A58D68]"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mono text-[#858580]">
                    <span className="text-[#A58D68] font-medium">
                      {project.number}
                    </span>
                    <span>/</span>
                    <span>{project.category}</span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    {project.id === "meridian" && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={STUDIO_ASSETS.meridianLogo}
                        alt="Logomarca oficial da Meridian"
                        className="h-10 w-10 rounded-lg object-contain shrink-0"
                      />
                    )}
                    <div>
                      <h3
                        id={`proj-${project.id}-title`}
                        className="font-display text-2xl font-medium tracking-[-0.02em] text-[#17191C]"
                      >
                        {project.title}
                      </h3>
                      {project.id === "cejusc" && (
                        <p className="text-xs text-[#858580] mt-0.5">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-sm leading-[1.75] text-[#555652]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#DDDAD1]/70">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="btn-outline !py-2.5 !px-4 !text-xs w-full sm:w-auto"
                  >
                    <span>Ver mais sobre o projeto</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A58D68]" />
                  </button>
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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#111214]/78 backdrop-blur-sm"
        >
          <div className="w-full max-w-[1120px] max-h-[calc(100dvh-24px)] sm:max-h-[calc(100dvh-48px)] bg-[#F4F2ED] border border-[#DDDAD1] shadow-[0_30px_90px_rgba(17,18,20,0.35)] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DDDAD1] bg-[#FFFFFF] px-5 sm:px-8 py-4 sm:py-5 shrink-0">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2.5 mono text-[10px] sm:text-[11px] text-[#858580]">
                  <span className="text-[#A58D68] font-medium">
                    {selectedProject.number}
                  </span>
                  <span>/</span>
                  <span>{selectedProject.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  {selectedProject.id === "meridian" && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={STUDIO_ASSETS.meridianLogo}
                      alt="Logomarca oficial da Meridian"
                      className="h-9 w-9 rounded-lg object-contain shrink-0"
                    />
                  )}
                  <div>
                    <h3
                      id="project-modal-title"
                      className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#17191C]"
                    >
                      {selectedProject.title}
                    </h3>
                    {selectedProject.id === "cejusc" && (
                      <p className="text-xs text-[#858580]">
                        {selectedProject.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="btn-outline !py-2 !px-3 !text-xs shrink-0"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Fechar</span>
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
              <div className="space-y-4 max-w-3xl">
                <p className="text-sm sm:text-[15px] leading-[1.8] text-[#17191C]">
                  {selectedProject.fullDescription}
                </p>

                {selectedProject.id === "cejusc" && (
                  <p className="text-xs leading-relaxed text-[#858580] border-l-2 border-[#A58D68] pl-3.5">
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
