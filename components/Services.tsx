import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section
      className="services section-shell"
      id="servicos"
      aria-labelledby="services-title"
    >
      <div className="section-heading mono">
        <span>03 / O QUE POSSO CONSTRUIR</span>
        <span>MENOS MODELO PRONTO. MAIS SOLUÇÃO CERTA.</span>
      </div>

      <Reveal className="services-head">
        <h2 id="services-title">
          Tecnologia com
          <br />
          <em>função definida.</em>
        </h2>
        <p>
          O formato vem depois do problema. A solução pode ser um sistema, um
          site, uma automação ou a combinação desses elementos.
        </p>
      </Reveal>

      <Reveal className="service-list">
        {services.map((service) => (
          <article key={service.id}>
            <span className="service-no mono">{service.number}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <span className="service-symbol" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
