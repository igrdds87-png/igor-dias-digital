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
      className="bg-[#F4F2ED] text-[#17191C] min-h-[calc(100svh-160px)] flex items-center py-20"
    >
      <div className="section-shell">
        <div className="max-w-xl space-y-5">
          <p className="mono text-[#A58D68]">OCORREU UM IMPREVISTO</p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em]">
            Não foi possível carregar esta visualização agora.
          </h1>
          <p className="text-sm leading-relaxed text-[#858580]">
            Você pode tentar recarregar ou retornar para a página inicial.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button type="button" onClick={() => reset()} className="btn-primary">
              Tentar novamente
            </button>
            <Link href="/" className="btn-outline">
              Ir para o início
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
