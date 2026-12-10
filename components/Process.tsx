import { Reveal } from "@/components/Reveal";
import { processSteps } from "@/data/process";

export function Process() {
  return (
    <section
      className="process section-shell"
      id="processo"
      aria-labelledby="process-title"
    >
      <div className="section-heading mono">
        <span>04 / COMO EU TRABALHO</span>
        <span>DO PROBLEMA À APLICAÇÃO.</span>
      </div>

      <Reveal className="process-layout">
        <div>
          <h2 id="process-title">
            Clareza antes
            <br />
            do <em>código.</em>
          </h2>
          <p>
            Uma boa solução começa entendendo o que precisa melhorar. O
            desenvolvimento acompanha esse objetivo do primeiro desenho à
            publicação.
          </p>
        </div>

        <div className="process-steps">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span className="mono">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
