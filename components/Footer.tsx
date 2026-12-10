import Link from "next/link";
import Image from "next/image";
import { STUDIO_ASSETS } from "@/data/projects";

export function Footer() {
  return (
    <footer className="bg-[#111214] text-[#F4F2ED] border-t border-white/10 py-8">
      <div className="section-shell flex flex-wrap items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3.5"
          aria-label="IGOR DIAS DIGITAL — início"
        >
          <span className="relative h-8 w-8 overflow-hidden border border-white/15 bg-[#eae7df] shrink-0">
            <Image
              src={STUDIO_ASSETS.igrddsLogo}
              alt="Logomarca IGRDDS"
              fill
              sizes="32px"
              style={{ objectFit: "cover" }}
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#F4F2ED]">
              IGOR DIAS
            </span>
            <span className="mt-1 mono text-[9px] tracking-[0.28em] text-[#A58D68]">
              DIGITAL
            </span>
          </span>
        </Link>

        <span className="mono text-[10px] text-[#9A9994]">
          MACAPÁ, AP · ATENDIMENTO EM TODO O BRASIL
        </span>

        <span className="mono text-[10px] text-[#9A9994]">
          © 2026 IGOR DIAS DIGITAL
        </span>
      </div>
    </footer>
  );
}
