import { getWhatsAppUrl } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="bg-[#FFFFFF] text-[#17191C] py-20 sm:py-28 border-t border-[#DDDAD1]"
    >
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DDDAD1] mono text-[#858580]">
          <span className="text-[#A58D68]">03 / O QUE POSSO CONSTRUIR</span>
          <span>MENOS MODELO PRONTO. MAIS SOLUÇÃO QUE SE PAGA.</span>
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
                O formato vem depois do problema. Seja um sistema interno, um
                site profissional ou uma loja virtual, o foco é economizar tempo
                e gerar resultado.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#DDDAD1]">
              {services.map((service) => {
                const serviceMessage = (
                  `Olá, Igor! Visitei o site da IGOR DIAS DIGITAL e gostaria de conversar sobre ${service.title}.`
                );
                const whatsappHref = getWhatsAppUrl(serviceMessage) ?? "#contato";

                return (
                  <a
                    key={service.id}
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-12 gap-4 items-start border-b border-[#DDDAD1] py-7 transition-colors hover:bg-[#FAF9F6] px-2 -mx-2 cursor-pointer"
                  >
                    <span className="col-span-2 sm:col-span-1 mono text-[#A58D68] pt-1">
                      {service.number}
                    </span>
                    <div className="col-span-9 sm:col-span-10 space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-[#17191C] group-hover:text-[#A58D68] transition-colors">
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
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
