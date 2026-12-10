import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="conteudo-principal"
      className="section-shell"
      style={{
        minHeight: "calc(100svh - 164px)",
        display: "flex",
        alignItems: "center",
        paddingTop: 64,
        paddingBottom: 64,
      }}
    >
      <div style={{ maxWidth: 680 }}>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" /> ERRO 404 · PÁGINA
          NÃO ENCONTRADA
        </p>
        <h1
          style={{
            fontSize: "clamp(42px, 6vw, 76px)",
            lineHeight: 1.04,
            letterSpacing: "-0.06em",
            margin: "22px 0 18px",
          }}
        >
          Este endereço não existe no estúdio.
        </h1>
        <p className="hero-lead">
          O conteúdo procurado pode ter sido movido ou o endereço digitado está
          incorreto. Volte à página inicial ou explore os projetos publicados.
        </p>
        <div className="hero-actions">
          <Link href="/" className="button button-bright">
            Voltar ao início <span aria-hidden="true">←</span>
          </Link>
          <Link href="/#projetos" className="button button-quiet">
            Explorar projetos <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
