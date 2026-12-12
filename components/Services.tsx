import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import { getWhatsAppUrl } from "@/config/site";

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="bg-[#F5F4F0] text-[#141413] py-24 sm:py-32 border-t border-[#DCD8CE]"
    >
      <div className="section-shell">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-16">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#0047FF]">
                Serviços
              </p>
              <h2
                id="services-title"
                className="font-display font-semibold text-[#141413] tracking-[-0.035em] leading-[1.08] text-[clamp(2rem,3.4vw,2.9rem)]"
              >
                Tecnologia com função definida
                <span className="text-[#0047FF]">.</span>
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-[#5C5B56]">
                O formato vem depois do problema. Seja um sistema interno, um
                site profissional ou uma loja virtual, o foco é economizar tempo
                e gerar resultado.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCD8CE] border-t border-b border-[#DCD8CE]">
              {services.map((service) => {
                const whatsappHref =
                  getWhatsAppUrl(
                    `Olá, Igor! Visitei o site da IGOR DIAS DIGITAL e gostaria de conversar sobre ${service.title}.`
                  ) ?? "#contato";

                return (
                  <a
                    key={service.id}
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-6 py-8 px-4 -mx-4 rounded-xl transition-all duration-200 hover:bg-[#EAE7DF] focus-visible:bg-[#EAE7DF] cursor-pointer"
                  >
                    <div className="space-y-2 max-w-xl">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#141413] group-hover:text-[#0047FF] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-[1.75] text-[#5C5B56]">
                        {service.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCD8CE] text-[#141413] transition-all duration-200 group-hover:border-[#0047FF] group-hover:bg-[#0047FF] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
