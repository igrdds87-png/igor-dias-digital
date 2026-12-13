"use client";

import Image from "next/image";
import { ArrowDownRight, Mail } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

function AmapaFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      aria-label="Bandeira do Amapá"
      role="img"
      className="w-[22px] h-[15px] rounded-[2px] shrink-0 overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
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
      aria-label="Bandeira do Brasil"
      role="img"
      className="w-[22px] h-[15px] rounded-[2px] shrink-0 overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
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
  const instagramUrl =
    siteConfig.social.instagramUrl ?? "https://instagram.com/igrddsdev";
  const email = siteConfig.contact.email ?? "igrddsdigital@gmail.com";

  const iconCircleClass =
    "w-11 h-11 rounded-full flex items-center justify-center bg-black/35 backdrop-blur-md border border-white/25 text-white hover:bg-[#F5F4F0] hover:text-[#141413] transition-all duration-200";

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative min-h-screen w-full overflow-hidden bg-[#141413] text-[#F5F4F0] flex flex-col justify-end"
    >
      {/* Full-Screen Cover Photo — Editorial B&W via CSS */}
      <Image
        src="/igor-hero.jpg"
        alt="Igor Dias trabalhando em projeto digital"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[center_58%] grayscale contrast-[1.18] brightness-[0.96] select-none"
      />

      {/* Focused Top & Balanced Bottom Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent"
      />

      {/* Bottom Content Row */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="hero-rise text-[11px] uppercase tracking-[0.22em] text-white/75 mb-2">
            DESIGNER &amp; DESENVOLVEDOR
          </p>

          <div className="hero-rise-delay-1 flex flex-wrap items-baseline gap-x-3.5 gap-y-2">
            <h1
              id="hero-title"
              className="font-display text-5xl md:text-6xl font-semibold tracking-tight leading-none text-[#F5F4F0]"
            >
              Igor Dias
              <span
                aria-hidden="true"
                className="inline-block w-[0.14em] h-[0.14em] bg-[#0047FF] ml-[0.06em] align-baseline"
              />
            </h1>

            <span className="inline-flex items-center gap-2 self-center translate-y-[2px]">
              <AmapaFlagIcon />
              <BrazilFlagIcon />
            </span>
          </div>

          <p className="hero-rise-delay-1 font-display text-base md:text-lg font-normal text-white/90 mt-3 max-w-md leading-snug">
            Sistemas e sites feitos para quem não pode perder tempo.
          </p>

          <div className="hero-rise-delay-2 mt-5 flex flex-wrap items-center gap-3">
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

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-5 w-px bg-white/25 mx-1"
            />

            <div className="flex items-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className={iconCircleClass}
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                </a>
              )}

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @igrddsdev"
                title="@igrddsdev"
                className={iconCircleClass}
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>

              <a
                href={`mailto:${email}`}
                aria-label={`Enviar e-mail para ${email}`}
                title={email}
                className={iconCircleClass}
              >
                <Mail
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom-Right Scroll Indicator ("EXPLORE" + animated thin vertical line) */}
        <a
          href="#origem"
          aria-label="Explorar próxima seção"
          className="hero-rise-delay-2 hidden sm:inline-flex flex-col items-center gap-3 self-end text-white/80 hover:text-white transition-colors"
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase">
            EXPLORE
          </span>
          <span
            aria-hidden="true"
            className="relative h-12 w-px overflow-hidden bg-white/25"
          >
            <span className="explore-line-pulse absolute inset-0 bg-[#F5F4F0]" />
          </span>
        </a>
      </div>
    </section>
  );
}
