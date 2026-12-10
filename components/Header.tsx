"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/#origem", label: "Origem" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#servicos", label: "O que faço" },
  { href: "/#processo", label: "Processo" },
];

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header" id="top">
        <Link
          className="brand"
          href="/"
          aria-label="IGOR DIAS DIGITAL — início"
        >
          <span className="brand-mark" aria-hidden="true">
            ID<span>↗</span>
          </span>
          <span className="brand-name">
            IGOR DIAS <small>DIGITAL</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() =>
            setOpenPath((prev) => (prev === pathname ? null : pathname))
          }
        >
          <span />
          <span />
        </button>

        <nav
          id="main-nav"
          className={`main-nav ${menuOpen ? "open" : ""}`}
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contato"
            className="nav-contact"
            onClick={() => setOpenPath(null)}
          >
            Conversar <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
