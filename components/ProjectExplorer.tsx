"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import {
  projects,
  STUDIO_ASSETS,
  type ProjectId,
  type StudioProject,
} from "@/data/projects";
import { getWhatsAppUrl } from "@/config/site";
import { Reveal } from "@/components/Reveal";

function ProjectLogoMark({ id }: { id: ProjectId }) {
  if (id === "meridian") {
    return (
      <div className="inline-flex items-center gap-2.5 sm:gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={STUDIO_ASSETS.meridianLogo}
          alt="Meridian"
          className="h-7 w-7 sm:h-9 sm:w-9 rounded-lg object-contain shrink-0"
        />
        <span className="font-display text-lg sm:text-xl font-semibold tracking-[-0.03em] text-[#141413]">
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

  if (id === "marcus") {
    return (
      <div className="inline-flex flex-col items-center leading-none text-center">
        <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.04em] text-[#141413]">
          MARCUS COSTA
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.24em] uppercase text-[#5C5B56]">
          ADVOCACIA
        </span>
      </div>
    );
  }

  if (id === "certidoes") {
    return (
      <div className="inline-flex flex-col items-center leading-none text-center">
        <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#141413]">
          CERTIDÕES
        </span>
        <span className="mt-1 font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#5C5B56]">
          OFICIAL DE JUSTIÇA
        </span>
      </div>
    );
  }

  if (id === "milklandia") {
    return (
      <div className="inline-flex flex-col items-center leading-none text-center">
        <span className="font-display text-lg sm:text-xl font-medium tracking-[0.12em] text-[#141413]">
          MILKLANDIA
        </span>
        <span className="mt-1 font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#5C5B56]">
          CONCEITO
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
  const [slideIndex, setSlideIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const modalScrollRef = useRef<HTMLDivElement>(null);

  const openProject = (project: StudioProject) => {
    setSelectedProject(project);
    setSlideIndex(0);
    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (
        e.key === "ArrowRight" &&
        selectedProject.slides.length > 1
      ) {
        setSlideIndex((prev) => (prev + 1) % selectedProject.slides.length);
      } else if (e.key === "ArrowLeft" && selectedProject.slides.length > 1) {
        setSlideIndex(
          (prev) =>
            (prev - 1 + selectedProject.slides.length) %
            selectedProject.slides.length
        );
      }
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const nextProject = selectedProject
    ? projects[
        (projects.findIndex((p) => p.id === selectedProject.id) + 1) %
          projects.length
      ]
    : null;

  const activeSlide =
    selectedProject?.slides[slideIndex] ?? selectedProject?.slides[0];

  const similarProjectWhatsApp = selectedProject
    ? getWhatsAppUrl(
        `Olá, Igor! Vi o projeto ${selectedProject.title} no site da IGOR DIAS DIGITAL e gostaria de conversar sobre algo nessa linha.`
      )
    : null;

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="bg-[#F5F4F0] text-[#141413] py-14 sm:py-24 lg:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell">
        {/* Top 2-Column Editorial Header (Ramotion reference) */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14">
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
              Sistemas, automações, sites e estudos visuais feitos sob medida.
              Clique em uma marca para ver o projeto em detalhes.
            </p>
          </div>
        </Reveal>

        {/* Clean Borderless Clickable Logo Wall (Ramotion style) */}
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-2 sm:gap-y-4">
            {projects.map((project, idx) => {
              const isOddLast =
                projects.length % 2 === 1 && idx === projects.length - 1;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`Explorar projeto ${project.title}`}
                  className={`group relative flex flex-col items-center justify-center px-3 py-8 sm:px-6 sm:py-12 bg-transparent transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0047FF] ${
                    isOddLast ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-300">
                    <ProjectLogoMark id={project.id} />
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-3.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#0047FF] opacity-65 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200"
                  >
                    <span>Ver detalhes</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Editorial Case Study Modal (Dennis Snellenberg + Ramotion inspired) */}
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
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#141413]/75 backdrop-blur-md"
        >
          <div
            ref={modalScrollRef}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F5F4F0] text-[#141413] rounded-2xl border border-[#141413]/10 shadow-[0_32px_96px_rgba(20,20,19,0.42)]"
          >
            {/* 1. Discreet Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 md:px-12 py-4 backdrop-blur-md bg-[#F5F4F0]/90 border-b border-[#141413]/10">
              <span className="font-display text-xs font-medium tracking-wide text-[#5C5B56] truncate">
                {selectedProject.title}
              </span>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors cursor-pointer"
              >
                <span>Fechar</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 2. Editorial Header + 4-Column Metadata Strip */}
            <div className="px-5 sm:px-8 md:px-12 pt-8 sm:pt-10 pb-6 sm:pb-8">
              <div className="flex items-center gap-3 mb-4">
                {selectedProject.id === "meridian" && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={STUDIO_ASSETS.meridianLogo}
                    alt="Meridian"
                    className="h-7 w-7 rounded-md object-contain shrink-0"
                  />
                )}
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0047FF]">
                  {selectedProject.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.06]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#5C5B56] max-w-2xl leading-relaxed">
                {selectedProject.subtitle}
              </p>

              {/* 4-Column Metadata Strip (No gray pills) */}
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 pt-6 mt-6 sm:mt-8 border-t border-[#141413]/12">
                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5B56]">
                    ESCOPO
                  </dt>
                  <dd className="text-sm font-medium text-[#141413]">
                    {selectedProject.scope}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5B56]">
                    TIPO
                  </dt>
                  <dd className="text-sm font-medium text-[#141413]">
                    {selectedProject.type}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5B56]">
                    TECNOLOGIAS
                  </dt>
                  <dd className="text-sm font-medium text-[#141413]">
                    {selectedProject.technologies}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5B56]">
                    ACESSO
                  </dt>
                  <dd className="text-sm font-medium">
                    {selectedProject.originalUrl ? (
                      <a
                        href={selectedProject.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0047FF] hover:underline"
                      >
                        <span>{selectedProject.accessLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[#141413]">
                        {selectedProject.accessLabel}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 3. High-Contrast Dark Visual Stage (only when slides exist) */}
            {activeSlide && (
              <div className="bg-[#161615] rounded-2xl p-2.5 sm:p-5 md:p-10 mx-3 sm:mx-6 md:mx-12">
                {/* Minimalist Browser Window Frame */}
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1F1F1E] shadow-2xl">
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#1B1B1A] border-b border-white/10">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <span className="font-mono text-[11px] text-white/50 truncate">
                      {selectedProject.domainLabel}
                    </span>
                    <span className="w-9" aria-hidden="true" />
                  </div>

                  <div className="bg-[#111110]">
                    {failedSlides[activeSlide.src] ? (
                      <div className="aspect-[16/9] w-full flex flex-col items-center justify-center px-6 text-center gap-2 bg-[#161615]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                          {selectedProject.category}
                        </span>
                        <span className="font-display text-2xl sm:text-3xl font-semibold text-white/90">
                          {selectedProject.title}
                        </span>
                        <span className="font-mono text-[11px] text-white/40">
                          Prévia visual indisponível
                        </span>
                      </div>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={`${selectedProject.title} — ${activeSlide.caption}`}
                        onError={() =>
                          setFailedSlides((prev) => ({
                            ...prev,
                            [activeSlide.src]: true,
                          }))
                        }
                        className="w-full h-auto max-h-[540px] object-cover object-top block"
                      />
                    )}
                  </div>
                </div>

                {/* Clean Caption + High-Contrast Carousel Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-white/60 leading-relaxed max-w-2xl">
                    {activeSlide.caption}
                  </p>

                  {selectedProject.slides.length > 1 && (
                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) =>
                              (prev - 1 + selectedProject.slides.length) %
                              selectedProject.slides.length
                          )
                        }
                        aria-label="Tela anterior"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <span className="font-mono text-xs text-white/75 min-w-[46px] text-center">
                        {String(slideIndex + 1).padStart(2, "0")} /{" "}
                        {String(selectedProject.slides.length).padStart(2, "0")}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setSlideIndex(
                            (prev) => (prev + 1) % selectedProject.slides.length
                          )
                        }
                        aria-label="Próxima tela"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 4. 2-Column Editorial Case Body + 3 Concrete Highlights */}
            <div className="px-5 sm:px-8 md:px-12 py-8 sm:py-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-4">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Sobre o projeto
                  </h4>
                </div>
                <div className="md:col-span-8 space-y-4 text-[15px] leading-[1.85] text-[#5C5B56]">
                  {selectedProject.editorialParagraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* 3 Concrete Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-8 border-t border-[#141413]/12">
                {selectedProject.highlights.map((item) => (
                  <div key={item.title} className="space-y-1.5">
                    <h5 className="font-display text-sm font-semibold text-[#141413]">
                      {item.title}
                    </h5>
                    <p className="text-sm leading-relaxed text-[#5C5B56]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Case Study Footer with WhatsApp CTA + Next Project */}
            <div className="px-5 sm:px-8 md:px-12 py-5 sm:py-6 border-t border-[#141413]/12 flex flex-wrap items-center justify-between gap-4 bg-[#ECEAE2]/50">
              {similarProjectWhatsApp && (
                <a
                  href={similarProjectWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
                >
                  <span>Quero um projeto nessa linha</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => openProject(nextProject)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] hover:text-[#0047FF] transition-colors cursor-pointer ml-auto"
                >
                  <span>Próximo projeto: {nextProject.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
