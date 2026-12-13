"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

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
      {/* 3 faixas horizontais: azul, verde, amarelo */}
      <rect width="24" height="5.33" y="0" fill="#0072CE" />
      <rect width="24" height="5.34" y="5.33" fill="#009B3A" />
      <rect width="24" height="5.33" y="10.67" fill="#FEDD00" />
      {/* Filetes finos branco/preto separando as faixas */}
      <rect width="24" height="0.55" y="5.05" fill="#FFFFFF" />
      <rect width="24" height="0.45" y="5.55" fill="#141413" />
      <rect width="24" height="0.45" y="10.25" fill="#141413" />
      <rect width="24" height="0.55" y="10.65" fill="#FFFFFF" />
      {/* Triângulo à esquerda com contorno geométrico da Fortaleza de São José */}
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

export function Hero() {
  const whatsappUrl = getWhatsAppUrl();
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const update = () => setLocalTime(formatMacapaTime());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative min-h-screen w-full overflow-hidden bg-[#141413] text-[#F5F4F0] flex flex-col justify-end"
    >
      {/* Full-Screen Cover Photo */}
      <Image
        src="/igor-hero.jpg"
        alt="Igor Dias trabalhando em projeto digital"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[center_58%] contrast-[1.04] select-none"
      />

      {/* Focused Light Top & Bottom Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
      />

      {/* Compact Bottom Content Row */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        {/* Bottom-Left: Compact Copy & CTAs */}
        <div>
          <p className="hero-rise text-[11px] uppercase tracking-[0.22em] text-white/75 mb-2">
            DESIGNER &amp; DESENVOLVEDOR
          </p>

          <h1
            id="hero-title"
            className="hero-rise-delay-1 font-display text-5xl md:text-6xl font-semibold tracking-tight leading-none text-[#F5F4F0]"
          >
            Igor Dias
            <span
              aria-hidden="true"
              className="inline-block w-[0.14em] h-[0.14em] bg-[#0047FF] ml-[0.06em] align-baseline"
            />
          </h1>

          <p className="hero-rise-delay-1 font-display text-base md:text-lg font-normal text-white/90 mt-3 max-w-md leading-snug">
            Sistemas e sites feitos para quem não pode perder tempo.
          </p>

          <div className="hero-rise-delay-2 mt-5 flex flex-wrap gap-3">
            <a
              href="#projetos"
              style={{ color: "#141413" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F5F4F0] !text-[#141413] font-medium px-5 py-2.5 text-sm hover:bg-[#EAE7DF] transition-colors"
            >
              <span style={{ color: "#141413" }} className="!text-[#141413]">
                Ver projetos
              </span>
              <ArrowDownRight
                style={{ color: "#141413" }}
                className="h-4 w-4 !text-[#141413]"
                aria-hidden="true"
              />
            </a>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center gap-2 rounded-full bg-black/35 backdrop-blur-md border border-white/25 !text-white font-medium px-5 py-2.5 text-sm hover:bg-white/15 transition-colors"
              >
                <span>Conversar pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom-Right: Live Macapá Location & Time Pill with Amapá + Brazil Mini Flags */}
        <div className="hero-rise-delay-2 inline-flex flex-wrap items-center gap-2 self-start md:self-end bg-black/45 backdrop-blur-md border border-white/15 text-[#F5F4F0] text-xs px-3.5 py-2 rounded-full">
          <span className="inline-flex items-center gap-1.5">
            <AmapaFlagIcon />
            <span>Macapá, AP</span>
          </span>
          {localTime && (
            <>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[11px]">{localTime}</span>
            </>
          )}
          <span className="text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BrazilFlagIcon />
            <span>Todo o Brasil</span>
          </span>
        </div>
      </div>
    </section>
  );
}
