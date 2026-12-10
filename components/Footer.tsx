import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-[#131518] text-[#F4F2ED] border-t border-[#262A31]">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center border border-[#A58D68]/60 bg-[#1B1E23] font-display text-xs font-semibold tracking-wider text-[#F4F2ED]"
              >
                ID
              </span>
              <div className="leading-none">
                <p className="font-display text-sm font-semibold tracking-[0.22em]">
                  {siteConfig.brand.lineOne}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.28em] text-[#A58D68]">
                  {siteConfig.brand.lineTwo}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#9C9D98]">
              {siteConfig.brand.positioning}
            </p>
            <p className="text-xs tracking-[0.16em] uppercase text-[#A58D68]">
              {siteConfig.brand.signature}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="eyebrow-label text-[#9C9D98]">Navegação</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Início", href: "/" },
                { label: "Projetos selecionados", href: "/#projetos" },
                { label: "Serviços", href: "/#servicos" },
                { label: "Processo", href: "/#processo" },
                { label: "Sobre Igor", href: "/#sobre" },
                { label: "Contato", href: "/#contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F4F2ED]/80 hover:text-[#A58D68] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Column */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="eyebrow-label text-[#9C9D98]">Projetos</h2>
            <ul className="space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="group inline-flex items-center gap-2 text-[#F4F2ED]/80 hover:text-[#F4F2ED] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[#A58D68]">
                      {project.number}
                    </span>
                    <span>{project.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#9C9D98] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A58D68]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#262A31] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C9D98]">
          <p>
            © {year} {siteConfig.brand.name}. Todos os direitos reservados.
          </p>
          <p>
            Concebido e desenvolvido por{" "}
            <span className="text-[#F4F2ED]">{siteConfig.brand.owner}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
