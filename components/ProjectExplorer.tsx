"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import {
  getProjectById,
  LIDI_IMAGES,
  projects,
  STUDIO_LINKS,
  type ProjectId,
  type StudioProject,
} from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { ProjectWindow } from "@/components/ProjectWindow";

function StagePreview({ project }: { project: StudioProject }) {
  if (project.id === "cejusc") {
    return (
      <div className="preview-window">
        <div className="preview-chrome">
          <i />
          <i />
          <i />
          <span>CEJUSC / AMBIENTE DE APOIO</span>
        </div>
        <div className="cejusc-preview">
          <div>
            <div className="mini-brand">CEJUSC</div>
            <div className="mini-sub">FLUXO DE PREPARAÇÃO</div>
            <div className="mini-progress">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="mini-card">
              <small className="mini-label">ETAPA 01 / 05</small>
              <strong>Dados iniciais</strong>
              <p>Informações fictícias para ilustrar a sequência de trabalho.</p>
            </div>
          </div>
          <div className="mini-steps">
            <div className="mini-step">
              <b>01</b> Dados iniciais
            </div>
            <div className="mini-step">
              <b>02</b> Polo ativo
            </div>
            <div className="mini-step">
              <b>03</b> Polo passivo
            </div>
            <div className="mini-step">
              <b>04</b> Resultado
            </div>
            <div className="mini-step">
              <b>05</b> Termo e conferência
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "meridian") {
    return (
      <div className="meridian-preview">
        <aside className="mini-sidebar">
          <div className="mini-meridian-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STUDIO_LINKS.meridianIcon} alt="" />
            <span>MERIDIAN</span>
          </div>
          <span className="selected">◈ Visão geral</span>
          <span>◷ Finanças</span>
          <span>⌂ Faculdade</span>
          <span>☑ Lembretes</span>
          <span>▦ Agenda</span>
          <span>↗ Viagem</span>
        </aside>
        <div className="mini-dash">
          <small>PERSONAL COMMAND CENTER / AMBIENTE DEMONSTRATIVO</small>
          <h4>Seu espaço, em contexto.</h4>
          <div className="mini-metrics">
            <div className="mini-metric">
              <small>Saldo de exemplo</small>
              <b>R$ 2.880</b>
            </div>
            <div className="mini-metric">
              <small>Tarefas abertas</small>
              <b>03</b>
            </div>
            <div className="mini-metric">
              <small>Agenda</small>
              <b>02</b>
            </div>
          </div>
          <div className="mini-task">
            <b>Prioridades do ambiente</b>
            <span>□ Revisar planejamento semanal</span>
            <span>□ Organizar atividades acadêmicas</span>
            <span>□ Conferir compromissos da agenda</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "paes") {
    return (
      <div className="paes-stage-live">
        <div className="paes-stage-label mono">
          PRÉVIA DO SITE ORIGINAL · PAES SERVIÇOS
        </div>
        <iframe
          src={STUDIO_LINKS.paes}
          title="Prévia do site original da PAES Serviços"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="lidi-preview">
      <div className="lidi-preview-copy">
        <span className="lidi-wordmark">LIDIMODA</span>
        <small>COLEÇÃO ATEMPORAL / MACAPÁ</small>
        <b>A temporada do estilo sofisticado.</b>
        <p>Vitrine, escolha de peças e jornada de compra.</p>
      </div>
      <div className="lidi-preview-image">
        <Image
          src={LIDI_IMAGES.casual}
          alt="Vitrine LidiModa — Conjunto casual"
          fill
          sizes="(max-width: 680px) 50vw, 400px"
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}

export function ProjectExplorer() {
  const [activeId, setActiveId] = useState<ProjectId>("cejusc");
  const [modalProject, setModalProject] = useState<StudioProject | null>(null);
  const [windowOpen, setWindowOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  const activeProject = getProjectById(activeId);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const openProjectWindow = (project: StudioProject) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setModalProject(project);
    window.requestAnimationFrame(() => {
      setWindowOpen(true);
    });
  };

  const closeProjectWindow = useCallback(() => {
    setWindowOpen(false);
    closeTimerRef.current = window.setTimeout(() => {
      setModalProject(null);
      openBtnRef.current?.focus();
    }, 280);
  }, []);

  return (
    <section
      className="projects section-shell"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <div className="section-heading mono">
        <span>02 / TRABALHOS SELECIONADOS</span>
        <span>QUATRO PROJETOS. QUATRO CONTEXTOS REAIS.</span>
      </div>

      <Reveal className="projects-intro">
        <h2 id="projects-title">
          Não são conceitos.
          <br />
          <em>São coisas que eu construí.</em>
        </h2>
        <p>
          Cada projeto começou com um contexto específico. Explore a história e
          abra a experiência para conhecer o que foi desenvolvido.
        </p>
      </Reveal>

      <Reveal>
        <div className="project-explorer">
          <div
            className="project-index"
            role="tablist"
            aria-label="Selecionar projeto"
          >
            {projects.map((project) => {
              const isActive = project.id === activeId;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`project-choice ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(project.id)}
                >
                  <span className="choice-no mono">{project.number}</span>
                  <span className="choice-copy">
                    <b>{project.short}</b>
                    <small>{project.subtitle}</small>
                  </span>
                  <span className="choice-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
            <div className="index-foot mono">
              <span>SELECIONE UM PROJETO</span>
              <span>{activeProject.number} — 04</span>
            </div>
          </div>

          <div
            className="project-stage"
            role="tabpanel"
            aria-live="polite"
            aria-label={`Prévia de ${activeProject.title}`}
          >
            <div className="stage-top mono">
              <span>{activeProject.kicker}</span>
              <span className="live-label">
                <i aria-hidden="true" /> {activeProject.liveBadge}
              </span>
            </div>

            <div className="stage-preview">
              <StagePreview project={activeProject} />
            </div>

            <div className="stage-bottom">
              <div>
                <p className="stage-category mono">{activeProject.category}</p>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
              </div>
              <button
                ref={openBtnRef}
                type="button"
                className="button button-bright"
                onClick={() => openProjectWindow(activeProject)}
              >
                Explorar projeto <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <p className="projects-note mono">
        AS PRÉVIAS DE MERIDIAN E LIDIMODA UTILIZAM DADOS FICTÍCIOS. A
        DEMONSTRAÇÃO DO CEJUSC NÃO EXPÕE REGISTROS PROCESSUAIS.
      </p>

      <ProjectWindow
        project={modalProject}
        isOpen={windowOpen}
        onClose={closeProjectWindow}
        onNotify={showToast}
      />

      <div
        className={`toast ${toastVisible ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </section>
  );
}
