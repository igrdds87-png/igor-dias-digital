"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Play } from "lucide-react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import { projects, type ProjectSlug } from "@/data/projects";
import { ProjectDemoRenderer } from "@/demos/ProjectDemoRenderer";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDemoSlug, setActiveDemoSlug] = useState<ProjectSlug>("meridian");

  const featuredProject = projects[0]; // PROJETO 01 — MERIDIAN
  const otherProjects = projects.slice(1); // 02, 03, 04
  const activeDemoProject =
    projects.find((p) => p.slug === activeDemoSlug) ?? projects[0];

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 36,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".project-parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToDemo = (slug: ProjectSlug) => {
    setActiveDemoSlug(slug);
    const labEl = document.getElementById("laboratorio-interativo");
    if (labEl) {
      labEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projetos"
      aria-labelledby="projetos-heading"
      className="py-24 sm:py-32 bg-[#F4F2ED]"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div className="project-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[#DFDBD2]">
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-[#A58D68] mb-3">
              Portfólio Selecionado
            </p>
            <h2
              id="projetos-heading"
              className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#17191C] leading-[1.08]"
            >
              Quatro projetos, quatro problemas reais resolvidos com software.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#777873] max-w-md lg:ml-auto">
              Cada trabalho abaixo possui estudo de caso completo e uma
              demonstração funcional independente para você explorar na prática.
            </p>
          </div>
        </div>

        {/* PROJETO 01 — MERIDIAN (Destaque Especial Escuro) */}
        <article className="project-reveal mt-12 bg-[#131518] text-[#F4F2ED] border border-[#262A31]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Editorial Visual */}
            <div className="lg:col-span-7 relative min-h-[290px] sm:min-h-[420px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#262A31]">
              <Link
                href={`/projetos/${featuredProject.slug}`}
                data-cursor="VER PROJETO"
                className="block relative h-full w-full min-h-[290px] sm:min-h-[420px]"
              >
                <Image
                  src={featuredProject.coverImage}
                  alt={featuredProject.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="project-parallax-img object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131518]/85 via-[#131518]/20 to-transparent" />
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="border border-[#A58D68]/70 bg-[#131518]/85 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#A58D68]">
                    PROJETO {featuredProject.number} · DESTAQUE AUTORAL
                  </span>
                </div>
              </Link>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <p className="eyebrow-label text-[#A58D68]">
                    {featuredProject.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F2ED]">
                    {featuredProject.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#9C9D98]">
                  {featuredProject.shortDescription}
                </p>

                <div className="pt-2 border-t border-[#262A31]">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#777873] mb-3">
                    Diferenciais
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.differentials.map((diff) => (
                      <span
                        key={diff}
                        className="border border-[#262A31] bg-[#1B1E23] px-2.5 py-1 text-[11px] text-[#F4F2ED]/85"
                      >
                        {diff}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#262A31] flex flex-wrap items-center gap-3">
                <Link
                  href={`/projetos/${featuredProject.slug}`}
                  className="btn-editorial-dark !py-3 !px-5 !text-xs"
                >
                  <span>Explorar projeto</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => jumpToDemo("meridian")}
                  className="inline-flex items-center gap-2 border border-[#363B44] px-4 py-3 text-xs font-medium text-[#F4F2ED] hover:border-[#A58D68] hover:text-[#A58D68] transition-colors"
                >
                  <Play className="h-3 w-3" />
                  <span>Testar demonstração</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* PROJETOS 02, 03, 04 — Composições Editoriais Assimétricas */}
        <div className="mt-14 space-y-12">
          {otherProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={project.slug}
                className="project-reveal group border border-[#DFDBD2] bg-[#FFFFFF] transition-colors duration-300 hover:border-[#CCC6BA]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 relative min-h-[260px] sm:min-h-[360px] overflow-hidden bg-[#ECE9E2] ${
                      reverse
                        ? "lg:order-2 lg:border-l border-b lg:border-b-0 border-[#DFDBD2]"
                        : "lg:border-r border-b lg:border-b-0 border-[#DFDBD2]"
                    }`}
                  >
                    <Link
                      href={`/projetos/${project.slug}`}
                      data-cursor="VER PROJETO"
                      className="block relative h-full w-full min-h-[260px] sm:min-h-[360px]"
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="project-parallax-img object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-5 left-5 bg-[#F4F2ED]/92 border border-[#DFDBD2] px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#17191C]">
                        PROJETO {project.number}
                      </span>
                    </Link>
                  </div>

                  {/* Text */}
                  <div
                    className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between ${
                      reverse ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <p className="eyebrow-label text-[#A58D68]">
                        {project.category}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                        <Link
                          href={`/projetos/${project.slug}`}
                          className="hover:text-[#A58D68] transition-colors"
                        >
                          {project.name}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#777873]">
                        {project.shortDescription}
                      </p>

                      <div className="pt-3 flex flex-wrap gap-2">
                        {project.differentials.slice(0, 5).map((diff) => (
                          <span
                            key={diff}
                            className="border border-[#DFDBD2] bg-[#FAF9F6] px-2.5 py-1 text-[11px] text-[#17191C]/80"
                          >
                            {diff}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#DFDBD2] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/projetos/${project.slug}`}
                          className="btn-editorial-primary !py-2.5 !px-5 !text-xs"
                        >
                          <span>Ver detalhes</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => jumpToDemo(project.slug)}
                          className="inline-flex items-center gap-1.5 border border-[#DFDBD2] px-3.5 py-2.5 text-xs font-medium text-[#17191C] hover:border-[#17191C] transition-colors"
                        >
                          <Play className="h-3 w-3 text-[#A58D68]" />
                          <span>Testar demo</span>
                        </button>
                      </div>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#777873] hover:text-[#17191C] transition-colors"
                      >
                        <span>Acessar original</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* LABORATÓRIO INTERATIVO NA HOME */}
        <div
          id="laboratorio-interativo"
          className="project-reveal mt-20 pt-16 border-t border-[#DFDBD2]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="eyebrow-label text-[#A58D68] mb-2">
                Demonstrações Interativas
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                Experimente os sistemas na prática.
              </h3>
              <p className="mt-2 text-sm text-[#777873] max-w-xl">
                Todas as simulações abaixo rodam de forma independente no seu
                navegador, com dados inteiramente fictícios.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Selecionar demonstração interativa"
              className="flex flex-wrap gap-2"
            >
              {projects.map((proj) => {
                const active = proj.slug === activeDemoSlug;
                return (
                  <button
                    key={proj.slug}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveDemoSlug(proj.slug)}
                    className={`border px-4 py-2.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#17191C] bg-[#17191C] text-[#F4F2ED]"
                        : "border-[#DFDBD2] bg-[#FFFFFF] text-[#777873] hover:border-[#17191C] hover:text-[#17191C]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#A58D68] mr-2">
                      {proj.number}
                    </span>
                    {proj.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#777873]">
            <span>{activeDemoProject.demoSubtitle}</span>
            <Link
              href={`/projetos/${activeDemoProject.slug}`}
              className="editorial-link font-medium text-[#17191C]"
            >
              <span>Abrir estudo completo de {activeDemoProject.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A58D68]" />
            </Link>
          </div>

          <div
            role="tabpanel"
            aria-label={`Demonstração interativa de ${activeDemoProject.name}`}
            data-cursor="INTERAGIR"
          >
            <ProjectDemoRenderer slug={activeDemoSlug} />
          </div>
        </div>
      </div>
    </section>
  );
}
