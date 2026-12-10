import { Reveal } from "@/components/Reveal";

const TIMELINE = [
  {
    no: "01",
    title: "A ROTINA",
    copy: "Identificar atritos no trabalho e na organização diária.",
  },
  {
    no: "02",
    title: "A PRIMEIRA SOLUÇÃO",
    copy: "Construir uma ferramenta para reduzir tarefas repetitivas no CEJUSC.",
  },
  {
    no: "03",
    title: "A EXPANSÃO",
    copy: "Levar a mesma lógica para produtos pessoais e experiências comerciais.",
  },
  {
    no: "04",
    title: "O ESTÚDIO",
    copy: "Transformar esse repertório em soluções digitais sob medida.",
  },
];

export function OriginStory() {
  return (
    <section
      className="origin section-shell"
      id="origem"
      aria-labelledby="origin-title"
    >
      <div className="section-heading mono">
        <span>01 / DE ONDE VEIO</span>
        <span>O COMEÇO NÃO FOI UMA EMPRESA.</span>
      </div>

      <Reveal className="origin-grid">
        <div className="origin-statement">
          <p className="eyebrow dark-eyebrow">
            UMA HISTÓRIA DE NECESSIDADE, CURIOSIDADE E CONSTRUÇÃO
          </p>
          <h2 id="origin-title">
            Antes de criar soluções para outras pessoas, eu precisava{" "}
            <em>resolver as minhas.</em>
          </h2>
        </div>

        <div className="origin-copy">
          <p>
            Minha relação com tecnologia não começou com a ideia de abrir um
            estúdio. Começou com curiosidade: computadores, informática e a
            vontade de entender como as coisas funcionam.
          </p>
          <p>
            Enquanto estudante de Direito e estagiário, passei a conviver com
            rotinas que exigiam organização, repetição e atenção aos detalhes.
            Percebi que parte daquele trabalho poderia ser melhor estruturada
            com ferramentas digitais.
          </p>
          <p>
            Em vez de apenas conviver com o problema, comecei a construir. O
            primeiro passo foi automatizar uma rotina do CEJUSC. Depois vieram
            projetos mais amplos, incluindo a Meridian, meu centro de comando
            pessoal.
          </p>
          <p>
            O IGOR DIAS DIGITAL nasce dessa evolução: transformar necessidades
            reais em software útil, claro e bem construído.
          </p>
          <a className="text-link" href="#projetos">
            Ver essa trajetória nos projetos <span aria-hidden="true">↘</span>
          </a>
        </div>
      </Reveal>

      <Reveal>
        <div className="origin-sequence" aria-label="Linha do tempo da trajetória">
          {TIMELINE.map((step) => (
            <article key={step.no}>
              <span className="sequence-no mono">{step.no}</span>
              <div>
                <b>{step.title}</b>
                <p>{step.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
