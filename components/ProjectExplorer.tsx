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

const PROJECT_STACK_TAGS: Record<ProjectId, string[]> = {
  cejusc: ["Automação", "Fluxo por etapas", "Geração de termos"],
  meridian: ["Next.js", "TypeScript", "PWA Local-First"],
  paes: ["HTML / CSS", "Design B2B", "Qualificação WhatsApp"],
  lidimoda: ["Next.js", "E-commerce", "Catálogo interativo"],
};

function ProjectLogoMark({ id }: { id: ProjectId }) {
  if (id === "meridian") {
    return (
      <div className="inline-flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={STUDIO_ASSETS.meridianLogo}
          alt="Meridian"
          className="h-9 w-9 rounded-lg object-contain shrink-0"
        />
        <span className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#141413]">
          Meridian
        </span>
      </div>
    );
  }

  if (id === "cejusc") {
    return (
      <div className="inline-flex flex-col items-center leading-none">
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#141413]">
          CEJUSC
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.22em] uppercase text-[#5C5B56]">
          EMPRESARIAL
        </span>
      </div>
    );
  }

  if (id === "paes") {
    return (
      <div className="inline-flex flex-col items-center leading-none">
        <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.08em] text-[#141413]">
          PAES
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.24em] uppercase text-[#5C5B56]">
          SERVIÇOS
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center leading-none">
      <span className="font-display text-xl sm:text-2xl font-medium tracking-[0.14em] text-[#141413]">
        LIDIMODA
      </span>
      <span className="mt-1 font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#5C5B56]">
        MODA FEMININA
      </span>
    </div>
  );
}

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
        {/* Top 2-Column Editorial Header (Ramotion reference) */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                PROJETOS
              </p>
              <h2
                id="projects-title"
                className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141413]"
              >
                O que já foi feito<span className="text-[#0047FF]">.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5B56] max-w-md">
              Sistemas, automações e sites que rodam no dia a dia de empresas e
              profissionais. Clique em uma marca para ver o projeto em detalhes.
            </p>
          </div>
        </Reveal>

        {/* Clean Spacious Clickable Logo Wall */}
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCD8CE]">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Explorar projeto ${project.title}`}
                className="group relative flex flex-col items-center justify-center min-h-[190px] sm:min-h-[220px] px-6 py-12 bg-[#F5F4F0] border-r border-b border-[#DCD8CE] hover:bg-[#EAE7DF]/65 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0047FF] focus-visible:z-10"
              >
                <div className="opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300">
                  <ProjectLogoMark id={project.id} />
                </div>

                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1 text-[11px] font-medium text-[#0047FF] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200"
                >
                  <span>Ver detalhes</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Project Detail Modal (preserved with stack tags + external link) */}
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

              <div className="flex items-center gap-2 shrink-0">
                {selectedProject.originalUrl && (
                  <a
                    href={selectedProject.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-pill !py-2 !px-3.5 !text-xs"
                  >
                    <span>Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fechar detalhes do projeto"
                  className="btn-outline-pill !py-2 !px-3.5 !text-xs"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Fechar</span>
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
              <div className="space-y-4 max-w-3xl">
                <p className="text-sm sm:text-[15px] leading-[1.8] text-[#141413]">
                  {selectedProject.fullDescription}
                </p>

                {/* Discreet Stack / Technologies Tags */}
                <div className="flex flex-wrap items-center gap-2">
                  {PROJECT_STACK_TAGS[selectedProject.id].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#EAE7DF] border border-[#DCD8CE] px-3 py-1 text-[11px] font-medium text-[#5C5B56]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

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
