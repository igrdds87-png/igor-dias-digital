"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/animations/gsapConfig";
import type { ProjectItem } from "@/data/projects";
import { ProjectDemoRenderer } from "@/demos/ProjectDemoRenderer";

interface ProjectDetailViewProps {
  project: ProjectItem;
  previous: ProjectItem;
  next: ProjectItem;
}

export function ProjectDetailView({
  project,
  previous,
  next,
}: ProjectDetailViewProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isDarkHero = project.theme === "dark";

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".case-hero-item", {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".case-reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <main ref={containerRef} id="conteudo-principal" className="pt-[74px]">
      {/* 1 & 2. Project Hero + Editorial Visual */}
      <section
        className={`py-16 sm:py-24 border-b ${
          isDarkHero
            ? "bg-[#131518] text-[#F4F2ED] border-[#262A31]"
            : "bg-[#F4F2ED] text-[#17191C] border-[#DFDBD2]"
        }`}
      >
        <div className="editorial-container">
          {/* Back Breadcrumb */}
          <div className="case-hero-item mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projetos"
              className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                isDarkHero
                  ? "text-[#9C9D98] hover:text-[#F4F2ED]"
                  : "text-[#777873] hover:text-[#17191C]"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A58D68]" />
              <span>Voltar aos projetos</span>
            </Link>

            <span className="font-mono text-xs tracking-[0.16em] text-[#A58D68]">
              PROJETO {project.number} / 04
            </span>
          </div>

          {/* Title & Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="case-hero-item eyebrow-label text-[#A58D68]">
                {project.category}
              </p>
              <h1 className="case-hero-item font-display text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
                {project.name}
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p
                className={`case-hero-item text-base leading-relaxed ${
                  isDarkHero ? "text-[#9C9D98]" : "text-[#777873]"
                }`}
              >
                {project.overview}
              </p>
              <div className="case-hero-item flex flex-wrap items-center gap-3">
                <a
                  href="#demo"
                  className={
                    isDarkHero ? "btn-editorial-dark" : "btn-editorial-primary"
                  }
                >
                  <span>Testar demonstração</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 border px-5 py-3.5 text-sm font-medium transition-colors ${
                    isDarkHero
                      ? "border-[#363B44] text-[#F4F2ED] hover:border-[#A58D68] hover:text-[#A58D68]"
                      : "border-[#CCC6BA] text-[#17191C] hover:border-[#17191C] bg-[#FFFFFF]"
                  }`}
                >
                  <span>Acessar projeto original</span>
                  <ExternalLink className="h-4 w-4 text-[#A58D68]" />
                </a>
              </div>
            </div>
          </div>

          {/* Cover Artwork */}
          <div
            className={`case-hero-item mt-12 relative aspect-[16/9] max-h-[540px] w-full overflow-hidden border ${
              isDarkHero ? "border-[#262A31]" : "border-[#DFDBD2]"
            }`}
          >
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3 & 4. Problema e Solução */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-b border-[#DFDBD2]">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="case-reveal lg:col-span-6 space-y-4">
              <p className="eyebrow-label text-[#A58D68]">01 · O Problema</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                A necessidade que motivou a construção.
              </h2>
              <p className="text-base leading-relaxed text-[#777873]">
                {project.problem}
              </p>
            </div>

            <div className="case-reveal lg:col-span-6 space-y-4 lg:border-l lg:border-[#DFDBD2] lg:pl-12">
              <p className="eyebrow-label text-[#A58D68]">02 · A Solução</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                Arquitetura funcional pensada sob medida.
              </h2>
              <p className="text-base leading-relaxed text-[#777873]">
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Funcionalidades Principais e Aspectos Técnicos Confirmados */}
      <section className="py-20 sm:py-24 bg-[#F4F2ED] border-b border-[#DFDBD2]">
        <div className="editorial-container space-y-16">
          <div className="case-reveal grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="eyebrow-label text-[#A58D68]">
                03 · Funcionalidades
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                Principais capacidades do projeto.
              </h2>
              <div className="pt-4 border-t border-[#DFDBD2]">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#777873] mb-3">
                  Base técnica e recursos
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.confirmedTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DFDBD2] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#17191C]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DFDBD2] border border-[#DFDBD2]">
              {project.features.map((feat, idx) => (
                <div key={feat.title} className="bg-[#FFFFFF] p-6 sm:p-7 space-y-3">
                  <span className="font-mono text-xs text-[#A58D68]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-medium text-[#17191C]">
                    {feat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#777873]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Demonstração Interativa Completa */}
      <section
        id="demo"
        aria-labelledby="demo-heading"
        className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#DFDBD2]"
      >
        <div className="editorial-container">
          <div className="case-reveal max-w-3xl space-y-3 mb-8">
            <p className="eyebrow-label text-[#A58D68]">
              04 · Demonstração Interativa
            </p>
            <h2
              id="demo-heading"
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#17191C]"
            >
              {project.demoTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#777873]">
              {project.demoSubtitle}
            </p>
          </div>

          <div className="case-reveal" data-cursor="INTERAGIR">
            <ProjectDemoRenderer slug={project.slug} />
          </div>

          <div className="case-reveal mt-5 flex flex-wrap items-center justify-between gap-4 border border-[#DFDBD2] bg-[#FAF9F6] px-5 py-4">
            <div className="flex items-start gap-2.5 text-xs text-[#777873] max-w-2xl">
              <ShieldCheck className="h-4 w-4 text-[#A58D68] shrink-0 mt-0.5" />
              <span>{project.demoDisclaimer}</span>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#17191C] hover:text-[#A58D68] transition-colors shrink-0"
            >
              <span>Abrir projeto original em nova aba</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#A58D68]" />
            </a>
          </div>
        </div>
      </section>

      {/* 8 & 9. Navegação Contínua Entre Projetos */}
      <section
        aria-label="Navegação entre projetos"
        className="bg-[#F4F2ED] border-b border-[#DFDBD2]"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DFDBD2]">
            <Link
              href={`/projetos/${previous.slug}`}
              data-cursor="ANTERIOR"
              className="group py-12 md:pr-10 flex flex-col justify-between gap-4 hover:opacity-90 transition-opacity"
            >
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#777873]">
                <ArrowLeft className="h-3.5 w-3.5 text-[#A58D68] transition-transform duration-300 group-hover:-translate-x-1" />
                <span>Projeto anterior</span>
              </span>
              <div>
                <p className="font-mono text-xs text-[#A58D68]">
                  {previous.number} · {previous.category}
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#17191C] group-hover:text-[#A58D68] transition-colors">
                  {previous.name}
                </p>
              </div>
            </Link>

            <Link
              href={`/projetos/${next.slug}`}
              data-cursor="PRÓXIMO"
              className="group py-12 md:pl-10 flex flex-col justify-between gap-4 md:items-end md:text-right hover:opacity-90 transition-opacity"
            >
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#777873]">
                <span>Próximo projeto</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A58D68] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <div>
                <p className="font-mono text-xs text-[#A58D68]">
                  {next.number} · {next.category}
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-medium text-[#17191C] group-hover:text-[#A58D68] transition-colors">
                  {next.name}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
