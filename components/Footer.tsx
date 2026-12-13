"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { STUDIO_ASSETS } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/SocialIcons";

export function Footer() {
  const [year, setYear] = useState(2026);
  const instagramUrl =
    siteConfig.social.instagramUrl ?? "https://instagram.com/igrddsdev";

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <footer
      aria-label="Rodapé"
      className="bg-[#F5F4F0] text-[#141413] border-t border-[#DCD8CE] py-10"
    >
      <div className="section-shell flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Brand Identity + Signature */}
        <div className="space-y-2">
          <Link
            href="/"
            aria-label="IGRDDS — IGOR DIAS DIGITAL"
            className="inline-flex items-center gap-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STUDIO_ASSETS.igrddsLogo}
              alt="IGRDDS"
              width={665}
              height={241}
              className="h-[20px] w-auto object-contain opacity-90"
            />
            <span className="h-4 w-[1px] bg-[#DCD8CE]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#141413]">
              IGOR DIAS DIGITAL
            </span>
          </Link>
          <p className="text-xs text-[#5C5B56]">
            Software, automação e sites feitos para quem não pode perder tempo.
          </p>
        </div>

        {/* Back to Top + Optional Instagram + Dynamic Copyright */}
        <div className="flex flex-col sm:items-end gap-2">
          <div className="flex items-center gap-5">
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir perfil no Instagram"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#0047FF]" />
                <span>@igrddsdev</span>
              </a>
            )}
            <a
              href="#inicio"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#0047FF]" aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs text-[#5C5B56]">
            © {year} IGOR DIAS DIGITAL. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
