import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getWhatsAppUrl } from "@/config/site";

export function Contact() {
  const whatsappUrl =
    getWhatsAppUrl() ??
    "https://wa.me/5596992089782?text=Ol%C3%A1%2C%20Igor!%20Visitei%20o%20site%20da%20IGOR%20DIAS%20DIGITAL%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-[#111214] text-[#F4F2ED] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10 mono text-[#9A9994]">
          <span className="text-[#A58D68]">05 / CONTATO</span>
          <span>PRÓXIMO PASSO</span>
        </div>

        <Reveal>
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <h2
                id="contact-title"
                className="font-display font-medium text-[#F4F2ED] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,4vw,3.25rem)]"
              >
                Pode começar com uma conversa
                <span className="text-[#A58D68]">.</span>
              </h2>
              <p className="text-sm sm:text-base leading-[1.8] text-[#9A9994] max-w-lg">
                Conte o que precisa funcionar melhor. A primeira etapa é
                entender o cenário e alinhar a solução ideal para o seu projeto.
              </p>
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-on-dark"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="mono text-[11px] text-[#A58D68]">
                MACAPÁ, AP · ATENDIMENTO EM TODO O BRASIL
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
