"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { STUDIO_ASSETS } from "@/data/projects";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <footer
      aria-label="Rodapé"
      className="bg-[#111214] text-[#F4F2ED] border-t border-white/10 py-10"
    >
      <div className="section-shell flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Brand Identity + Signature */}
        <div className="space-y-2.5">
          <Link
            href="/"
            aria-label="IGRDDS — IGOR DIAS DIGITAL"
            className="inline-flex items-center gap-3.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STUDIO_ASSETS.igrddsLogo}
              alt="IGRDDS"
              width={665}
              height={241}
              className="h-[22px] w-auto object-contain brightness-0 invert opacity-95"
            />
            <span className="h-4 w-[1px] bg-white/20" aria-hidden="true" />
            <span className="mono text-[10px] tracking-[0.22em] text-[#E6E4DF]">
              IGOR DIAS DIGITAL
            </span>
          </Link>
          <p className="text-xs text-[#A8A7A2]">
            Software, automação e sites feitos para quem não pode perder tempo.
          </p>
        </div>

        {/* Back to Top + Dynamic Copyright */}
        <div className="flex flex-col sm:items-end gap-2.5">
          <a
            href="#top"
            className="inline-flex items-center gap-2 mono text-[10px] text-[#E6E4DF] hover:text-[#A58D68] transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#A58D68]" aria-hidden="true" />
          </a>
          <p className="text-xs text-[#9A9994]">
            © {year} IGOR DIAS DIGITAL. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
