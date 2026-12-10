import Link from "next/link";
import Image from "next/image";
import { STUDIO_ASSETS } from "@/data/projects";

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="site-header-inner">
        <Link
          className="brand"
          href="/"
          aria-label="IGOR DIAS DIGITAL — página inicial"
        >
          <span className="brand-logo-wrap">
            <Image
              src={STUDIO_ASSETS.igrddsLogo}
              alt="Logomarca IGRDDS"
              fill
              priority
              sizes="40px"
              style={{ objectFit: "cover" }}
            />
          </span>
          <span className="brand-name">
            IGOR DIAS
            <small>DIGITAL</small>
          </span>
        </Link>
      </div>
    </header>
  );
}
