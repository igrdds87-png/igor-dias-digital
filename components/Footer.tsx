"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, Mail } from "lucide-react";
import { STUDIO_ASSETS } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/SocialIcons";
import { EmailLink } from "@/components/EmailLink";

function formatMacapaTime(): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Belem",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function AmapaFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className="w-4 h-[11px] rounded-[2px] shrink-0 overflow-hidden"
    >
      <rect width="24" height="5.33" y="0" fill="#0072CE" />
      <rect width="24" height="5.34" y="5.33" fill="#009B3A" />
      <rect width="24" height="5.33" y="10.67" fill="#FEDD00" />
      <rect width="24" height="0.55" y="5.05" fill="#FFFFFF" />
      <rect width="24" height="0.45" y="5.55" fill="#141413" />
      <rect width="24" height="0.45" y="10.25" fill="#141413" />
      <rect width="24" height="0.55" y="10.65" fill="#FFFFFF" />
      <polygon points="0,0 10.2,8 0,16" fill="#FFFFFF" />
      <polygon points="0,0.8 9.2,8 0,15.2" fill="#0072CE" />
      <polygon
        points="2.1,6.2 3.3,6.2 3.3,5.2 4.9,6.6 6.5,8 4.9,9.4 3.3,10.8 3.3,9.8 2.1,9.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function BrazilFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className="w-4 h-[11px] rounded-[2px] shrink-0 overflow-hidden"
    >
      <rect width="24" height="16" fill="#009C3B" />
      <polygon points="12,1.6 21.6,8 12,14.4 2.4,8" fill="#FFDF00" />
      <circle cx="12" cy="8" r="3.7" fill="#002776" />
      <path
        d="M8.5 7.4c2.1-.6 4.7-.3 7 .9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Footer() {
  const router = useRouter();
  const [year, setYear] = useState(2026);
  const [localTime, setLocalTime] = useState<string>("");
  const instagramUrl =
    siteConfig.social.instagramUrl ?? "https://instagram.com/igrddsdev";
  const email = siteConfig.contact.email ?? "igrddsdigital@gmail.com";

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
      setLocalTime(formatMacapaTime());
    });
    const timer = window.setInterval(() => {
      setLocalTime(formatMacapaTime());
    }, 30_000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <footer
      aria-label="Rodapé"
      className="bg-[#F5F4F0] text-[#141413] border-t border-[#DCD8CE] py-12"
    >
      <div className="section-shell space-y-8">
        {/* Clean Editorial Location & Local Time Strip (No pills, no dots) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#DCD8CE]">
          <div className="space-y-2">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5C5B56]">
              LOCALIZAÇÃO
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#141413]">
              <span className="inline-flex items-center gap-2">
                <AmapaFlagIcon />
                <span>Macapá, AP</span>
              </span>
              <span className="text-[#5C5B56]" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <BrazilFlagIcon />
                <span>Atendimento em todo o Brasil</span>
              </span>
            </div>
          </div>

          <div className="space-y-2 sm:text-right">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5C5B56]">
              HORÁRIO LOCAL
            </p>
            <p className="font-mono text-sm text-[#141413]">
              {localTime ? `${localTime} (BRT)` : "BRT"}
            </p>
          </div>
        </div>

        {/* Brand + Links + Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link
              href="/"
              aria-label="IGRDDS — IGOR DIAS DIGITAL"
              className="inline-flex items-center gap-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={STUDIO_ASSETS.igrddsLogo}
                alt="IGRDDS"
                width={665}
                height={241}
                className="h-[20px] w-auto object-contain opacity-90"
              />
              <span className="h-4 w-[1px] bg-[#DCD8CE]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#141413]">
                IGOR DIAS DIGITAL
              </span>
            </Link>
            <p className="text-xs text-[#5C5B56]">
              Software, automação e sites feitos para quem não pode perder tempo.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex flex-wrap items-center gap-5">
              <EmailLink
                email={email}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#0047FF]" strokeWidth={1.7} aria-hidden="true" />
                <span>{email}</span>
              </EmailLink>
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir perfil no Instagram"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#0047FF]" />
                  <span>@igrddsdev</span>
                </a>
              )}
              <a
                href="#inicio"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#0047FF] transition-colors"
              >
                <span>Voltar ao topo</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#0047FF]" aria-hidden="true" />
              </a>
            </div>
            <p
              onDoubleClick={() => router.push("/admin")}
              className="text-xs text-[#5C5B56]"
            >
              © {year} IGOR DIAS DIGITAL. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
