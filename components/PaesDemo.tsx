"use client";

import { ExternalLink, Maximize2 } from "lucide-react";
import { STUDIO_LINKS } from "@/data/projects";

interface PaesDemoProps {
  expanded?: boolean;
  onExpand?: () => void;
}

export function PaesDemo({ expanded = false, onExpand }: PaesDemoProps) {
  return (
    <div className="border border-[#DDDAD1] bg-[#FFFFFF] shadow-[0_18px_50px_rgba(23,25,28,0.06)]">
      {/* Top Preview Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
            <span className="h-2 w-2 rounded-full bg-[#DDDAD1]" />
            <span className="h-2 w-2 rounded-full bg-[#A58D68]" />
          </div>
          <span className="mono text-[10px] text-[#555652]">
            PAES SERVIÇOS · PRÉVIA INTERATIVA DO SITE ORIGINAL
          </span>
        </div>

        <div className="flex items-center gap-4">
          {!expanded && onExpand && (
            <button
              type="button"
              onClick={onExpand}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#17191C] hover:text-[#A58D68] transition-colors cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[#A58D68]" />
              <span>Ampliar janela</span>
            </button>
          )}
          <a
            href={STUDIO_LINKS.paesExternal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#17191C] hover:text-[#A58D68] transition-colors"
          >
            <span>Acessar site original</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#A58D68]" />
          </a>
        </div>
      </div>

      {/* Live Viewport — rendered immediately without blocking loading overlay */}
      <div
        className={`relative w-full bg-[#F4F2ED] ${
          expanded
            ? "h-[78vh] min-h-[560px]"
            : "h-[580px] sm:h-[680px] lg:h-[740px]"
        }`}
      >
        <iframe
          src={STUDIO_LINKS.paesEmbed}
          title="Site original da PAES Serviços"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0 block bg-[#FFFFFF]"
        />
      </div>
    </div>
  );
}
