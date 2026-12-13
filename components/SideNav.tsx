"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const TOP_LINKS = [
  { id: "origem", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "servicos", label: "Serviços" },
  { id: "contato", label: "Contato" },
];

export function SideNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      {/* Clean Fixed Header Over Hero */}
      <header
        id="top"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          overHero
            ? "bg-transparent text-white"
            : "bg-[#F5F4F0]/92 backdrop-blur-md border-b border-[#DCD8CE] text-[#141413]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
          {/* Original Two-Line Brand Signature */}
          <Link
            href="/"
            aria-label="igrdds — IGOR DIAS DIGITAL"
            className="inline-flex flex-col leading-none transition-opacity hover:opacity-85"
          >
            <span
              className={`font-display text-xl md:text-2xl font-bold tracking-tight lowercase ${
                overHero
                  ? "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                  : "text-[#141413]"
              }`}
            >
              igrdds
              <span
                aria-hidden="true"
                className="inline-block w-[0.18em] h-[0.18em] bg-[#0047FF] ml-[0.06em] align-baseline"
              />
            </span>
            <span
              className={`mt-1 text-[10px] md:text-[11px] font-medium uppercase tracking-[0.24em] ${
                overHero
                  ? "text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
                  : "text-[#5C5B56]"
              }`}
            >
              IGOR DIAS DIGITAL
            </span>
          </Link>

          {/* Desktop 3 Clean Links (No WhatsApp icon in header) */}
          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {TOP_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={getHref(item.id)}
                    className={`text-sm font-medium transition-colors ${
                      overHero
                        ? "text-white/90 hover:text-white"
                        : "text-[#141413] hover:text-[#0047FF]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu de navegação"}
            className={`md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
              overHero
                ? "border-white/25 bg-black/25 text-white"
                : "border-[#DCD8CE] bg-[#EAE7DF] text-[#141413]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-x-0 top-[82px] bottom-0 z-30 bg-[#F5F4F0]/98 backdrop-blur-md border-t border-[#DCD8CE] px-6 py-8 flex flex-col justify-between text-[#141413]"
        >
          <nav aria-label="Navegação móvel">
            <ul className="divide-y divide-[#DCD8CE]">
              {TOP_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={getHref(item.id)}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 text-base font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="pt-6 border-t border-[#DCD8CE] text-xs text-[#5C5B56]">
            Macapá, AP · Atendimento em todo o Brasil
          </p>
        </div>
      )}
    </>
  );
}
