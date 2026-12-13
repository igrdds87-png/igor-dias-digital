"use client";

import Image from "next/image";
import { ArrowDownRight, Mail } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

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

      {/* Compact Bottom-Left Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pb-10">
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
      </div>
    </section>
  );
}
