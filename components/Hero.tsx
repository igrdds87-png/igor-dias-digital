export function Hero() {
  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-topline mono">
        <span>ESTÚDIO DIGITAL INDEPENDENTE</span>
        <span>
          MACAPÁ · BRASIL <i className="status-dot" aria-hidden="true" />{" "}
          DISPONÍVEL PARA PROJETOS
        </span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" /> SOFTWARE /
            AUTOMAÇÃO / PRODUTO DIGITAL
          </p>
          <h1 id="hero-title">
            Eu construo
            <br />
            soluções para
            <br />
            <em>problemas reais.</em>
          </h1>
          <p className="hero-lead">
            Sistemas, automações e experiências digitais que nascem de
            necessidades concretas — e chegam a soluções que funcionam.
          </p>
          <div className="hero-actions">
            <a className="button button-bright" href="#projetos">
              Explorar projetos <span aria-hidden="true">↘</span>
            </a>
            <a className="button button-quiet" href="#origem">
              Conhecer a história <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Composição gráfica sobre transformar problemas em soluções digitais"
        >
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="art-cross cross-one" aria-hidden="true" />
          <div className="art-cross cross-two" aria-hidden="true" />
          <div className="art-core">
            <span className="core-index mono">ID / 001</span>
            <div className="core-symbol" aria-hidden="true">
              I<span>D</span>
            </div>
            <span className="core-caption mono">IDEIA → SISTEMA → IMPACTO</span>
          </div>
          <div className="float-note note-top mono" aria-hidden="true">
            <span>01</span> OBSERVAR
          </div>
          <div className="float-note note-bottom mono" aria-hidden="true">
            <span>02</span> CONSTRUIR
          </div>
          <div className="art-coordinates mono" aria-hidden="true">
            0°02&apos; · 51°03&apos;
            <br />
            AMAPÁ, BR
          </div>
        </div>
      </div>

      <div className="hero-bottom mono">
        <span>TECNOLOGIA APLICADA AO COTIDIANO.</span>
        <a href="#origem">
          ROLE PARA DESCOBRIR <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
