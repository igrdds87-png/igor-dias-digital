"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { STUDIO_LINKS } from "@/data/projects";
import { PaesDemo } from "@/components/PaesDemo";

interface ProjectWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectWindow({ isOpen, onClose }: ProjectWindowProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("modal-open");
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`project-window-backdrop ${isOpen ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada — PAES Serviços"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-shell">
        <div className="flex items-center justify-between border-b border-[#DDDAD1] bg-[#F4F2ED] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="mono text-[10px] text-[#A58D68]">PAES SERVIÇOS</span>
            <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#17191C]">
              PAES SERVIÇOS — VISUALIZAÇÃO AMPLIADA
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={STUDIO_LINKS.paesExternal}
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[10px] text-[#8C7552] hover:text-[#17191C] transition-colors"
            >
              ABRIR SITE ORIGINAL ↗
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização ampliada"
              className="inline-flex items-center gap-1.5 border border-[#DDDAD1] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#17191C] hover:border-[#17191C] transition-colors cursor-pointer"
            >
              <span>Fechar</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 overflow-auto bg-[#FFFFFF]">
          <PaesDemo expanded />
        </div>
      </div>
    </div>
  );
}
