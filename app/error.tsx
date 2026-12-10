"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="conteudo-principal"
      className="min-h-[80vh] flex items-center bg-[#F4F2ED] pt-24 pb-20"
    >
      <div className="editorial-container">
        <div className="max-w-xl space-y-5">
          <p className="eyebrow-label text-[#A58D68]">Ocorreu um imprevisto</p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#17191C]">
            Não foi possível carregar esta visualização agora.
          </h1>
          <p className="text-sm leading-relaxed text-[#777873]">
            Você pode tentar recarregar o componente ou retornar para a página
            inicial.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="btn-editorial-primary"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Tentar novamente</span>
            </button>
            <Link href="/" className="btn-editorial-secondary">
              <span>Ir para o início</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
