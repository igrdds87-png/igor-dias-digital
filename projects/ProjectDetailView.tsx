"use client";

import Link from "next/link";
import type { StudioProject } from "@/data/projects";
import { CejuscCaseStudy } from "@/components/CejuscCaseStudy";
import { MeridianDemo } from "@/components/MeridianDemo";
import { PaesDemo } from "@/components/PaesDemo";
import { LidimodaDemo } from "@/components/LidimodaDemo";

interface ProjectDetailViewProps {
  project: StudioProject;
  previous: StudioProject;
  next: StudioProject;
}

export function ProjectDetailView({
  project,
  previous,
  next,
}: ProjectDetailViewProps) {
  return (
    <main id="conteudo-principal" style={{ background: "#101411" }}>
      <section
        className="section-shell"
        style={{ paddingTop: 56, paddingBottom: 40 }}
      >
        <div className="section-heading mono">
          <Link href="/#projetos" style={{ color: "var(--acid)" }}>
            ← VOLTAR AOS PROJETOS
          </Link>
          <span>
            {project.number} / 04 · {project.category}
          </span>
        </div>

        <div
          className="dialog-project-intro"
          style={{ paddingLeft: 0, paddingRight: 0 }}
        >
          <div>
            <span className="mono">{project.kicker}</span>
            <h1
              style={{
                fontSize: "clamp(40px, 6vw, 76px)",
                letterSpacing: "-0.06em",
                lineHeight: 1.02,
                margin: "16px 0 0",
              }}
            >
              {project.title}
            </h1>
          </div>

          <div>
            <p style={{ marginBottom: project.originalUrl ? 22 : 0 }}>
              {project.origin}
              <br />
              <br />
              {project.solution}
            </p>
            {project.originalUrl && (
              <a
                href={project.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-bright"
              >
                Acessar projeto original <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section
        className="section-shell"
        style={{ paddingBottom: 72 }}
        aria-label={`Demonstração de ${project.title}`}
      >
        <div style={{ margin: "0 -14px" }}>
          {project.id === "cejusc" && <CejuscCaseStudy />}
          {project.id === "meridian" && <MeridianDemo />}
          {project.id === "paes" && <PaesDemo />}
          {project.id === "lidimoda" && <LidimodaDemo />}
        </div>
      </section>

      <section
        className="section-shell"
        style={{
          borderTop: "1px solid var(--line)",
          paddingTop: 42,
          paddingBottom: 56,
        }}
        aria-label="Navegação entre projetos"
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <Link href={`/projetos/${previous.slug}`} className="button button-quiet">
            <span>←</span> {previous.number} · {previous.title}
          </Link>
          <Link href={`/projetos/${next.slug}`} className="button button-bright">
            {next.number} · {next.title} <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
