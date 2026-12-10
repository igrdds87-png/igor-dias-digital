"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "Projetos", href: "/#projetos" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Processo", href: "/#processo" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/#contato" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpenPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F4F2ED]/92 backdrop-blur-md border-b border-[#DFDBD2]"
            : "bg-[#F4F2ED]/70 backdrop-blur-xs border-b border-transparent"
        }`}
      >
        <div className="editorial-container flex h-[74px] items-center justify-between">
          {/* Brand Identity */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="IGOR DIAS DIGITAL — Página inicial"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center bg-[#131518] text-[11px] font-display font-semibold tracking-wider text-[#F4F2ED] border border-[#A58D68]/50 transition-colors duration-300 group-hover:border-[#A58D68]"
            >
              ID
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[13px] font-semibold tracking-[0.2em] text-[#17191C]">
                {siteConfig.brand.lineOne}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.28em] text-[#A58D68]">
                {siteConfig.brand.lineTwo}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link text-[13px] font-medium tracking-[0.04em] text-[#17191C]/80 hover:text-[#17191C] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Availability + CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            {siteConfig.brand.availability.active && (
              <div className="flex items-center gap-2 text-[11px] tracking-[0.06em] text-[#777873]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#A58D68]"
                />
                <span>{siteConfig.brand.availability.label}</span>
              </div>
            )}
            <Link
              href="/#contato"
              className="inline-flex items-center gap-1.5 border border-[#17191C] px-4 py-2 text-[12px] font-medium tracking-[0.06em] uppercase text-[#17191C] transition-colors duration-300 hover:bg-[#17191C] hover:text-[#F4F2ED]"
            >
              <span>Conversar</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-[#DFDBD2] bg-[#FFFFFF] text-[#17191C] transition-colors hover:border-[#17191C]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Architectural Drawer (outside header so backdrop-filter does not clip fixed height) */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="md:hidden fixed inset-x-0 top-[74px] bottom-0 z-50 bg-[#131518] text-[#F4F2ED] flex flex-col justify-between p-8 overflow-y-auto"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col">
            {navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpenPath(null)}
                className="flex items-baseline justify-between border-b border-[#262A31] py-5 group"
              >
                <span className="font-display text-2xl font-medium tracking-tight text-[#F4F2ED] group-hover:text-[#A58D68] transition-colors">
                  {item.label}
                </span>
                <span className="text-xs font-mono text-[#A58D68]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="pt-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9C9D98]">
              {siteConfig.brand.signature}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#A58D68]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A58D68]" />
              <span>{siteConfig.brand.availability.label}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
