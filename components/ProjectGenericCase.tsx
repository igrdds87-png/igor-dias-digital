"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { StudioProject } from "@/data/projects";
import { getWhatsAppUrl } from "@/config/site";

interface ProjectGenericCaseProps {
  project: StudioProject;
}

export function ProjectGenericCase({ project }: ProjectGenericCaseProps) {
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const whatsappUrl = getWhatsAppUrl(
    `Olá, Igor! Vi o projeto ${project.title} no site da IGOR DIAS DIGITAL e gostaria de conversar sobre algo nessa linha.`
  );

  return (
    <div className="space-y-10 text-[#17191C]">
      {project.id === "milklandia" && (
        <div className="border-l-2 border-[#A58D68] bg-[#F4F2ED] px-4 py-3 text-xs sm:text-sm text-[#555652]">
          Conceito visual não oficial, sem vínculo de venda.
        </div>
      )}

      {/* Slides in browser frame (only when slides exist) */}
      {project.slides.length > 0 && (
        <div className="space-y-8">
          {project.slides.map((slide) => (
            <figure
              key={slide.src}
              className="bg-[#17191C] rounded-2xl p-4 sm:p-8 space-y-4"
            >
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1F1F1E] shadow-2xl">
                <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#1B1B1A] border-b border-white/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="font-mono text-[11px] text-white/50 truncate">
                    {project.domainLabel}
                  </span>
                  <span className="w-9" aria-hidden="true" />
                </div>

                <div className="bg-[#111110]">
                  {failedSlides[slide.src] ? (
                    <div className="aspect-[16/9] w-full flex flex-col items-center justify-center px-6 text-center gap-2 bg-[#17191C]">
                      <span className="mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                        {project.category}
                      </span>
                      <span className="font-display text-2xl font-medium text-white/90">
                        {project.title}
                      </span>
                    </div>
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={slide.src}
                      alt={`${project.title} — ${slide.caption}`}
                      onError={() =>
                        setFailedSlides((prev) => ({
                          ...prev,
                          [slide.src]: true,
                        }))
                      }
                      className="w-full h-auto max-h-[580px] object-cover object-top block"
                    />
                  )}
                </div>
              </div>

              <figcaption className="text-xs text-white/65 leading-relaxed">
                {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Editorial Paragraphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#DDDAD1]">
        <div className="lg:col-span-4">
          <h2 className="mono text-xs uppercase tracking-[0.18em] text-[#A58D68]">
            Sobre o projeto
          </h2>
        </div>
        <div className="lg:col-span-8 space-y-4 text-sm sm:text-[15px] leading-[1.85] text-[#555652]">
          {project.editorialParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Highlights 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#DDDAD1]">
        {project.highlights.map((item) => (
          <div key={item.title} className="space-y-2">
            <h3 className="font-display text-base font-medium text-[#17191C]">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#555652]">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* WhatsApp CTA */}
      {whatsappUrl && (
        <div className="pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#F4F2ED" }}
            className="inline-flex items-center gap-2 rounded-full bg-[#17191C] !text-[#F4F2ED] px-6 py-3 text-sm font-medium hover:bg-[#A58D68] hover:!text-white transition-colors"
          >
            <span style={{ color: "inherit" }}>Quero um projeto nessa linha</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
