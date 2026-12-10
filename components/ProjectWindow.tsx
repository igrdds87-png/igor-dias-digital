"use client";

import { useEffect, useRef } from "react";
import type { StudioProject } from "@/data/projects";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";

interface ProjectWindowProps {
  project: StudioProject | null;
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function ProjectWindow({
  project,
  isOpen,
  onClose,
  onNotify,
}: ProjectWindowProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("modal-open");
    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <div
      className={`project-window-backdrop ${isOpen ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label={`Demonstração do projeto ${project.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="dialog-shell">
        <div className="dialog-bar">
          <div className="dialog-brand">
            <span className="brand-mark small-mark" aria-hidden="true">
              ID
            </span>
            <span className="mono">
              {project.number} / 04 · {project.short}
            </span>
          </div>

          <div className="dialog-controls">
            {project.originalUrl && (
              <a
                href={project.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dialog-original"
              >
                PROJETO ORIGINAL ↗
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="dialog-close"
              aria-label="Fechar demonstração"
              onClick={onClose}
            >
              FECHAR <b aria-hidden="true">×</b>
            </button>
          </div>
        </div>

        <div className="dialog-content">
          <div className="dialog-project-intro">
            <div>
              <span className="mono">
                {project.number} / 04 · {project.category}
              </span>
              <h2>{project.title}</h2>
            </div>
            <p>
              {project.origin}
              <br />
              <br />
              {project.solution}
            </p>
          </div>

          {project.id === "cejusc" && <CejuscCaseStudy />}
          {project.id === "meridian" && <MeridianDemo />}
          {project.id === "paes" && <PaesDemo />}
          {project.id === "lidimoda" && <LidimodaDemo onNotify={onNotify} />}
        </div>
      </div>
    </div>
  );
}
