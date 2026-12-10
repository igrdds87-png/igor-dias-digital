"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
      <div style={{ maxWidth: 620 }}>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" /> OCORREU UM
          IMPREVISTO
        </p>
        <h1
          style={{
            fontSize: "clamp(34px, 5vw, 56px)",
            lineHeight: 1.08,
            letterSpacing: "-0.05em",
            margin: "20px 0 16px",
          }}
        >
          Não foi possível carregar esta visualização agora.
        </h1>
        <p className="hero-lead">
          Você pode tentar novamente ou retornar para a página inicial.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            onClick={() => reset()}
            className="button button-bright"
          >
            Tentar novamente <span aria-hidden="true">↺</span>
          </button>
          <Link href="/" className="button button-quiet">
            Ir para o início <span aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
