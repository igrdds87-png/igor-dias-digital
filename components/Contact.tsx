import { ArrowUpRight, Mail } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

export function Contact() {
  const whatsappUrl =
    getWhatsAppUrl() ??
    "https://wa.me/5596992089782?text=Ol%C3%A1%2C%20Igor!%20Visitei%20o%20site%20da%20IGOR%20DIAS%20DIGITAL%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";
  const instagramUrl =
    siteConfig.social.instagramUrl ?? "https://instagram.com/igrddsdev";
  const email = siteConfig.contact.email ?? "igrddsdigital@gmail.com";

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-[#F5F4F0] text-[#141413] py-24 sm:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell">
        <div className="rounded-3xl bg-[#EAE7DF] border border-[#DCD8CE] px-6 py-14 sm:px-14 sm:py-20 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
            Contato
          </p>

          <h2
            id="contact-title"
            className="mx-auto max-w-2xl font-display font-semibold text-[#141413] tracking-[-0.035em] leading-[1.08] text-[clamp(2rem,4.2vw,3.4rem)]"
          >
            Vamos conversar sobre o seu projeto
            <span className="text-[#0047FF]">?</span>
          </h2>

          <p className="mx-auto max-w-xl text-sm sm:text-base leading-[1.8] text-[#5C5B56]">
            Me chama no WhatsApp, conta o que você precisa e a gente vê o melhor
            caminho.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-pill !px-8 !py-4 !text-[15px]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Conversar pelo WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pill !px-6 !py-3.5 !text-sm"
            >
              <InstagramIcon className="h-4 w-4 text-[#141413]" />
              <span>@igrddsdev</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5B56]" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${email}`}
              className="btn-outline-pill !px-6 !py-3.5 !text-sm"
            >
              <Mail className="h-4 w-4 text-[#141413]" strokeWidth={1.7} aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>

          <p className="pt-2 text-xs font-medium tracking-[0.12em] uppercase text-[#5C5B56]">
            Macapá, AP · Atendimento em todo o Brasil
          </p>
        </div>
      </div>
    </section>
  );
}
