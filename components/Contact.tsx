import { ArrowUpRight } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5596992089782?text=Ol%C3%A1%2C%20Igor!%20Visitei%20o%20site%20da%20IGOR%20DIAS%20DIGITAL%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

export function Contact() {
  const whatsappUrl = WHATSAPP_URL;

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-[#111214] text-[#F4F2ED] py-20 sm:py-24 border-t border-white/10"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10 mono text-[#A8A7A2]">
          <span className="text-[#A58D68]">05 / CONTATO</span>
          <span>PRÓXIMO PASSO</span>
        </div>

        <div className="mx-auto max-w-2xl pt-14 pb-6 text-center space-y-6">
          <h2
            id="contact-title"
            className="font-display font-medium text-[#F4F2ED] tracking-[-0.03em] leading-[1.1] text-[clamp(2rem,4vw,3.25rem)]"
          >
            Tem um gargalo para resolver ou um projeto para tirar do papel
            <span className="text-[#A58D68]">?</span>
          </h2>

          <p className="mx-auto max-w-xl text-sm sm:text-base leading-[1.8] text-[#B6B5B0]">
            Me chame e conte em poucas linhas o que precisa funcionar melhor. A
            gente alinha o melhor caminho e o orçamento direto na conversa.
          </p>

          <div className="pt-3 flex justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark !px-7 !py-3.5"
            >
              <span>Conversar pelo WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="pt-4 mono text-[11px] text-[#A58D68]">
            MACAPÁ, AP · ATENDIMENTO EM TODO O BRASIL
          </p>
        </div>
      </div>
    </section>
  );
}
