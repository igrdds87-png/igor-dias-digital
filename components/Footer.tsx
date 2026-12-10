import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer section-shell">
      <Link className="brand" href="/">
        <span className="brand-mark" aria-hidden="true">
          ID<span>↗</span>
        </span>
        <span className="brand-name">
          IGOR DIAS <small>DIGITAL</small>
        </span>
      </Link>
      <span className="mono footer-center">
        SOFTWARE. AUTOMAÇÃO. EXPERIÊNCIAS DIGITAIS.
      </span>
      <span className="mono footer-right">© 2026 IGOR DIAS</span>
    </footer>
  );
}
