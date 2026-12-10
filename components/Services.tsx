import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import { getWhatsAppUrl } from "@/config/site";

export function Services() {
  const whatsappUrl =
    getWhatsAppUrl() ??
    "https://wa.me/5596992089782?text=Ol%C3%A1%2C%20Igor!%20Visitei%20o%20site%20da%20IGOR%20DIAS%20DIGITAL%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="bg-[#FFFFFF] text-[#17191C] py-24 sm:py-32 border-t border-[#DDDAD1]"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <span className="text-[#A58D68]">03 / O QUE POSSO CONSTRUIR</span>
          <span>MENOS MODELO PRONTO. MAIS SOLUÇÃO CERTA.</span>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-14">
            <div className="lg:col-span-4 space-y-5">
              <h2
                id="services-title"
                className="font-display font-medium text-[#17191C] tracking-[-0.03em] leading-[1.12] text-[clamp(1.85rem,3.2vw,2.65rem)]"
              >
                Tecnologia com função definida
                <span className="text-[#A58D68]">.</span>
              </h2>
              <p className="text-sm leading-[1.8] text-[#858580]">
                O formato vem depois do problema. A solução pode ser um sistema,
                um site, uma automação ou a combinação desses elementos.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#DDDAD1]">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="group grid grid-cols-12 gap-4 items-start border-b border-[#DDDAD1] py-7 transition-colors hover:bg-[#FAF9F6] px-2 -mx-2"
                >
                  <span className="col-span-2 sm:col-span-1 mono text-[#A58D68] pt-1">
                    {service.number}
                  </span>
                  <div className="col-span-9 sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-medium text-[#17191C]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#858580] max-w-xl">
                      {service.description}
                    </p>
                  </div>
                  <span
                    className="col-span-1 flex justify-end pt-1 text-[#A58D68] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Minimalist Commercial Pricing Block */}
        <Reveal>
          <div className="mt-20 border border-[#DDDAD1] bg-[#F4F2ED] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-3">
                <p className="mono text-[#A58D68]">INVESTIMENTO TRANSPARENTE</p>
                <p className="text-sm sm:text-[15px] leading-[1.8] text-[#555652]">
                  Cada projeto começa com uma conversa para entender sua
                  necessidade, definir o que será desenvolvido e alinhar os
                  detalhes da entrega.
                </p>
                <p className="text-xs leading-relaxed text-[#858580]">
                  A contratação é alinhada diretamente na conversa — sem
                  checkout automático ou cobrança pelo site.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-[#DDDAD1] bg-[#FFFFFF] p-6">
                    <p className="mono text-[10px] text-[#858580]">
                      CRIAÇÃO DO SITE
                    </p>
                    <p className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                      R$ 200,00
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#858580]">
                      Valor pela criação do site.
                    </p>
                  </div>

                  <div className="border border-[#DDDAD1] bg-[#FFFFFF] p-6">
                    <p className="mono text-[10px] text-[#858580]">
                      MANUTENÇÃO MENSAL
                    </p>
                    <p className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#17191C]">
                      R$ 80,00{" "}
                      <span className="text-sm font-normal text-[#858580]">
                        / mês
                      </span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#858580]">
                      Valor para manutenção, atualizações e modificações do
                      site.
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Conversar sobre meu projeto</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
