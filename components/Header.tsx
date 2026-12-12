"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialLinks } from "./SocialLinks";
const sections = [["inicio", "Início"], ["sobre", "Sobre"], ["projetos", "Projetos"], ["servicos", "Serviços"], ["contato", "Contato"]];
export function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("inicio");
  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      let current = "inicio";
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * .4) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  return <header className="studio-nav">
    <Link href="/#inicio" className="studio-brand" aria-label="IGRDDS — Igor Dias Digital"><span>IGRDDS<span className="gold">®</span></span><small>IGOR DIAS DIGITAL</small></Link>
    <p className="nav-intro">Software.<br />Automação.<br />Experiências digitais.</p>
    <nav aria-label="Navegação principal">{sections.map(([id, label], i) => <Link key={id} href={`/#${id}`} aria-current={(pathname === "/" ? active === id : id === "projetos") ? "location" : undefined}><span className="nav-index">0{i + 1}</span>{label}<span className="nav-dot" aria-hidden="true" /></Link>)}</nav>
    <div className="nav-bottom"><SocialLinks /><p className="mono">Macapá, AP<br />Atendimento em todo o Brasil</p></div>
  </header>;
}
