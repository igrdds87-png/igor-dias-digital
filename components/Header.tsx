import Link from "next/link";
import { STUDIO_ASSETS } from "@/data/projects";

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="site-header-inner">
        <Link
          href="/"
          aria-label="IGRDDS — IGOR DIAS DIGITAL"
          className="inline-flex flex-col items-center w-[155px] sm:w-[190px] py-1 focus-visible:outline-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={STUDIO_ASSETS.igrddsLogo}
            alt="IGRDDS"
            width={665}
            height={241}
            className="h-[26px] sm:h-[30px] w-auto object-contain select-none"
          />
          <span className="mt-1.5 font-mono text-[8.5px] sm:text-[9.5px] tracking-[0.28em] uppercase text-[#555652] leading-none text-center whitespace-nowrap">
            IGOR DIAS DIGITAL
          </span>
        </Link>
      </div>
    </header>
  );
}
