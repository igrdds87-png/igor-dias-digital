"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, projectPresentation } from "@/data/projects";
export function ProjectExplorer() {
  const [selected, setSelected] = useState(projects[0].id);
  return <section id="projetos" className="work-section" aria-labelledby="projects-title"><div className="section-kicker"><span>02 / TRABALHOS SELECIONADOS</span><span>{String(projects.length).padStart(2, "0")} PROJETOS REAIS</span></div>
    <div className="section-heading"><h2 id="projects-title">Do problema<br /><em>à prática.</em></h2><p>Ferramentas para a rotina.<br />Presença para os negócios.<br />Explore o que cada projeto resolve.</p></div>
    <div className="project-selector" aria-label="Escolher projeto">{projects.map(p => <button key={p.id} type="button" aria-pressed={selected === p.id} aria-controls={`preview-${p.id}`} onMouseEnter={() => setSelected(p.id)} onFocus={() => setSelected(p.id)} onClick={() => setSelected(p.id)}>{p.short}<ArrowUpRight size={15} aria-hidden="true" /></button>)}</div>
    <div className="preview-stack">{projects.map(p => {const visual = projectPresentation[p.id]; return <article key={p.id} id={`preview-${p.id}`} className={`project-preview theme-${p.id}`} hidden={p.id !== selected} aria-label={p.title}>
      <div className="project-visual">{visual.image ? <Image src={visual.image} alt={visual.alt} fill sizes="(max-width: 700px) 90vw, 65vw" className="project-image" /> : <div className="mandados-art"><span className="mono">RAFFAEL REIS</span><span>O trabalho jurídico.<br /><em>Mais organizado.</em></span><span className="mono">SISTEMA DE MANDADOS ↗</span></div>}</div>
      <div className="project-caption"><div><span className="eyebrow">{visual.kind} · {p.category}</span><h3>{p.title}</h3><p>{p.shortDescription}</p></div><Link className="project-detail-link" href={`/projetos/${p.slug}`}>Ver detalhes <ArrowUpRight size={21} /></Link></div>
    </article>;})}</div>
    <div className="work-index">{projects.map(p => <Link key={p.id} href={`/projetos/${p.slug}`}><span>{p.number}</span><strong>{p.title}</strong><span>{p.subtitle}</span><ArrowUpRight size={18} /></Link>)}</div>
  </section>;
}
