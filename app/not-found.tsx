import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="conteudo-principal"
      className="min-h-[82vh] flex items-center bg-[#F4F2ED] pt-24 pb-20"
    >
      <div className="editorial-container">
        <div className="max-w-2xl space-y-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#A58D68]">
            Erro 404 · Página não encontrada
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.035em] text-[#17191C] leading-[1.06]">
            Este endereço não existe no estúdio.
          </h1>
          <p className="text-base leading-relaxed text-[#777873]">
            O conteúdo procurado pode ter sido movido ou o endereço digitado
            está incorreto. Você pode retornar à página inicial ou explorar os
            projetos publicados.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link href="/" className="btn-editorial-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao início</span>
            </Link>
            <Link href="/#projetos" className="btn-editorial-secondary">
              <span>Ver projetos</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#A58D68]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
