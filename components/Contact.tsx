import { Reveal } from "@/components/Reveal";
import { getWhatsAppUrl } from "@/config/site";

export function Contact() {
  const whatsappUrl =
    getWhatsAppUrl() ??
    "https://wa.me/5596992089782?text=Ol%C3%A1%2C%20Igor!%20Visitei%20o%20site%20da%20IGOR%20DIAS%20DIGITAL%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

  return (
    <section
      className="contact section-shell"
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className="section-heading mono">
        <span>05 / PRÓXIMO PASSO</span>
        <span>UMA IDEIA, UMA DÚVIDA OU UM PROBLEMA?</span>
      </div>

      <Reveal className="contact-content">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" /> VAMOS TIRAR DO
          PAPEL
        </p>
        <h2 id="contact-title">
          O próximo projeto
          <br />
          pode começar com
          <br />
          <em>uma conversa.</em>
        </h2>
        <p className="contact-copy">
          Conte o que precisa funcionar melhor. A primeira etapa é entender o
          cenário e descobrir se uma solução digital faz sentido.
        </p>
        <a
          className="button button-bright contact-button"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </Reveal>

      <div className="contact-mark" aria-hidden="true">
        ID<span>↗</span>
      </div>
    </section>
  );
}
