import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
export function Hero() {
  const hasPortrait = existsSync(path.join(process.cwd(), "public/images/igor-dias.jpg"));
  return <section id="inicio" className="hero-editorial" aria-labelledby="hero-title">
    <span id="top" className="anchor-alias" />
    <div className="section-kicker"><span>ESTÚDIO DIGITAL INDEPENDENTE</span><span className="availability">Disponível para novos projetos</span></div>
    <div className="hero-grid"><div className="hero-copy"><p className="eyebrow">Olá, eu sou Igor Dias.</p><h1 id="hero-title">Tecnologia para<br /><em>problemas</em><br />reais<span className="gold">.</span></h1><p className="hero-description">Sistemas, automação e experiências digitais que nascem de necessidades concretas. Da minha rotina para a sua próxima ideia.</p><div className="hero-actions"><a className="btn-primary" href="#projetos">Explorar projetos <ArrowDown size={17} /></a>{getWhatsAppUrl() && <a className="text-link" href={getWhatsAppUrl()!} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp <ArrowUpRight size={17} /></a>}</div></div>
    <div className={`portrait-composition ${hasPortrait ? "has-portrait" : ""}`}>
      {hasPortrait ? <Image src="/images/igor-dias.jpg" alt="Igor Dias, criador da IGOR DIAS DIGITAL" fill sizes="(max-width: 700px) 90vw, 35vw" preload className="portrait-image" /> : <><span className="portrait-top mono">IDEIAS QUE VIRAM FERRAMENTAS</span><span className="portrait-monogram" aria-hidden="true">ig<span>or.</span></span><span className="portrait-orbit" aria-hidden="true">↗</span></>}
      <div className="portrait-signature"><span>Igor Dias</span><small>DESENVOLVIMENTO & VISÃO DE PRODUTO</small></div>
    </div></div><div className="hero-foot mono"><span>FEITO A PARTIR DA VIDA REAL</span><a href="#sobre">Conheça a minha história ↓</a></div>
  </section>;
}
