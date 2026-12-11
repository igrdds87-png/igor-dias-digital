"use client";

import { useState } from "react";
import { projects, STUDIO_ASSETS } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";
import { ProjectWindow } from "@/components/ProjectWindow";

export function ProjectExplorer() {
  const [paesExpanded, setPaesExpanded] = useState(false);

  const cejusc = projects[0];
  const meridian = projects[1];
  const paes = projects[2];
  const lidimoda = projects[3];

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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-12 pb-16">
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
                Quatro projetos reais com origens e naturezas distintas —
                apresentados de forma fiel ao que cada um é.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-24 sm:space-y-32">
          {/* 01 — CEJUSC EMPRESARIAL */}
          <Reveal>
            <article
              aria-labelledby="proj-cejusc-title"
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <div className="lg:col-span-4 space-y-5">
                <div className="flex items-center gap-3 mono text-[#858580]">
                  <span className="text-[#A58D68] font-medium">
                    {cejusc.number}
                  </span>
                  <span>/</span>
                  <span>{cejusc.category}</span>
                </div>
                <h3
                  id="proj-cejusc-title"
                  className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]"
                >
                  {cejusc.title}
                </h3>
                <p className="text-sm font-medium text-[#17191C]">
                  {cejusc.subtitle}
                </p>
                <p className="text-sm leading-[1.8] text-[#555652]">
                  {cejusc.description}
                </p>
                <p className="text-xs leading-relaxed text-[#858580] border-l-2 border-[#A58D68] pl-3.5">
                  Apresentação visual segura da tela inicial. Nenhum dado
                  processual, nome ou documento real é exposto.
                </p>
              </div>

              <div className="lg:col-span-8">
                <CejuscCaseStudy />
              </div>
            </article>
          </Reveal>

          {/* 02 — MERIDIAN */}
          <Reveal>
            <article
              aria-labelledby="proj-meridian-title"
              className="pt-20 border-t border-[#DDDAD1] space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3 mono text-[#858580]">
                    <span className="text-[#A58D68] font-medium">
                      {meridian.number}
                    </span>
                    <span>/</span>
                    <span>{meridian.category}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={STUDIO_ASSETS.meridianLogo}
                      alt="Logomarca oficial da Meridian"
                      className="h-11 w-11 rounded-lg object-contain shrink-0"
                    />
                    <div>
                      <h3
                        id="proj-meridian-title"
                        className="font-display text-2xl sm:text-3xl font-medium tracking-[0.06em] text-[#17191C]"
                      >
                        {meridian.title}
                      </h3>
                      <p className="text-xs text-[#858580]">
                        {meridian.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm sm:text-[15px] leading-[1.8] text-[#555652]">
                    {meridian.description}
                  </p>
                </div>
              </div>

              <MeridianDemo />
            </article>
          </Reveal>

          {/* 03 — PAES SERVIÇOS */}
          <Reveal>
            <article
              aria-labelledby="proj-paes-title"
              className="pt-20 border-t border-[#DDDAD1] space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-3 mono text-[#858580]">
                    <span className="text-[#A58D68] font-medium">
                      {paes.number}
                    </span>
                    <span>/</span>
                    <span>{paes.category}</span>
                  </div>
                  <h3
                    id="proj-paes-title"
                    className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]"
                  >
                    {paes.title}
                  </h3>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm sm:text-[15px] leading-[1.8] text-[#555652]">
                    {paes.description}
                  </p>
                </div>
              </div>

              <PaesDemo onExpand={() => setPaesExpanded(true)} />
            </article>
          </Reveal>

          {/* 04 — LIDIMODA */}
          <Reveal>
            <article
              aria-labelledby="proj-lidimoda-title"
              className="pt-20 border-t border-[#DDDAD1] space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-3 mono text-[#858580]">
                    <span className="text-[#A58D68] font-medium">
                      {lidimoda.number}
                    </span>
                    <span>/</span>
                    <span>{lidimoda.category}</span>
                  </div>
                  <h3
                    id="proj-lidimoda-title"
                    className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]"
                  >
                    {lidimoda.title}
                  </h3>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm sm:text-[15px] leading-[1.8] text-[#555652]">
                    {lidimoda.description}
                  </p>
                </div>
              </div>

              <LidimodaDemo />
            </article>
          </Reveal>
        </div>
      </div>

      <ProjectWindow
        isOpen={paesExpanded}
        onClose={() => setPaesExpanded(false)}
      />
    </section>
  );
}
