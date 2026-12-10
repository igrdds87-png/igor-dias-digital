import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="conteudo-principal"
      className="bg-[#F4F2ED] text-[#17191C] min-h-[calc(100svh-160px)] flex items-center py-20"
    >
      <div className="section-shell">
        <div className="max-w-xl space-y-6">
          <p className="mono text-[#A58D68]">ERRO 404 · PÁGINA NÃO ENCONTRADA</p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.1]">
            Este endereço não existe no estúdio
            <span className="text-[#A58D68]">.</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#858580]">
            O conteúdo procurado pode ter sido movido ou o endereço digitado
            está incorreto.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar ao início</span>
            </Link>
            <Link href="/#projetos" className="btn-outline">
              <span>Ver projetos</span>
              <ArrowUpRight className="h-4 w-4 text-[#A58D68]" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
