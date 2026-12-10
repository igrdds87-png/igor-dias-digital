"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

const PROJECT_TYPES = [
  "Sistemas sob medida",
  "Aplicação web",
  "Automação de processos",
  "Ferramenta administrativa",
  "Site institucional",
  "Landing page",
  "E-commerce",
  "Integração / solução digital",
  "Outro projeto",
];

interface ContactSectionProps {
  preselectedProjectType?: string;
}

export function ContactSection({
  preselectedProjectType,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectionState, setSelectionState] = useState<{
    source: string | undefined;
    value: string;
  }>({
    source: preselectedProjectType,
    value:
      preselectedProjectType && PROJECT_TYPES.includes(preselectedProjectType)
        ? preselectedProjectType
        : PROJECT_TYPES[0],
  });
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "prepared" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const projectType =
    selectionState.source === preselectedProjectType
      ? selectionState.value
      : preselectedProjectType && PROJECT_TYPES.includes(preselectedProjectType)
        ? preselectedProjectType
        : selectionState.value;

  const setProjectType = (value: string) => {
    setSelectionState({ source: preselectedProjectType, value });
  };

  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint);
  const hasEmail = Boolean(siteConfig.contact.email);
  const whatsappBaseUrl = getWhatsAppUrl();

  const composedBrief = [
    `Nova solicitação — ${siteConfig.brand.name}`,
    `Nome: ${name.trim()}`,
    `E-mail: ${email.trim()}`,
    `Tipo de projeto: ${projectType}`,
    "",
    "Descrição da necessidade:",
    message.trim(),
  ].join("\n");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Preencha nome, e-mail e uma breve descrição da necessidade.");
      return;
    }

    // 1. Real configured endpoint dispatch
    if (siteConfig.contact.formEndpoint) {
      setStatus("submitting");
      try {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            projectType,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Falha no envio");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        setErrorMsg(
          "Não foi possível concluir o envio automático agora. Você pode copiar o resumo abaixo."
        );
        return;
      }
    }

    // 2. Configured mailto fallback
    if (siteConfig.contact.email) {
      const subject = encodeURIComponent(
        `Novo projeto (${projectType}) — ${name.trim()}`
      );
      const body = encodeURIComponent(composedBrief);
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
      setStatus("prepared");
      return;
    }

    // 3. Honest fallback when contact channels are not yet configured in config/site.ts
    setStatus("prepared");
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composedBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  const dynamicWhatsAppUrl = getWhatsAppUrl(
    name.trim() || message.trim() ? composedBrief : undefined
  );

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="py-24 sm:py-32 bg-[#FFFFFF] border-t border-[#DFDBD2]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Conversion Copy */}
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow-label text-[#A58D68]">Contato Comercial</p>
            <h2
              id="contato-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-[-0.03em] text-[#17191C] leading-[1.1]"
            >
              Tem uma ideia ou um problema que precisa de solução?
            </h2>
            <p className="text-base leading-relaxed text-[#777873]">
              Vamos conversar sobre o seu próximo projeto.
            </p>

            <div className="pt-4 border-t border-[#DFDBD2] space-y-4">
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-between border border-[#DFDBD2] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#17191C] hover:border-[#A58D68] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#A58D68]" />
                    <span>{siteConfig.contact.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#777873]" />
                </a>
              )}

              {whatsappBaseUrl && (
                <a
                  href={dynamicWhatsAppUrl ?? whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#17191C] bg-[#17191C] px-4 py-3.5 text-sm text-[#F4F2ED] hover:bg-[#A58D68] hover:border-[#A58D68] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4" />
                    <span>Conversar pelo WhatsApp</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {!hasEndpoint && !hasEmail && !whatsappBaseUrl && (
                <div className="border border-[#DFDBD2] bg-[#FAF9F6] p-4 flex items-start gap-3">
                  <Info className="h-4 w-4 text-[#A58D68] shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed text-[#777873] space-y-1">
                    <p className="font-medium text-[#17191C]">
                      Canais diretos prontos para configuração
                    </p>
                    <p>
                      Nenhum e-mail ou WhatsApp foi inventado nesta publicação.
                      Ao preencher o formulário ao lado, você gera um briefing
                      estruturado pronto para copiar. Para ativar envio direto
                      ou WhatsApp, basta definir as variáveis de contato em{" "}
                      <code className="font-mono text-[11px] text-[#17191C]">
                        config/site.ts
                      </code>
                      .
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#DFDBD2] bg-[#FAF9F6] p-6 sm:p-9 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome ou empresa"
                    className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-4 py-3 text-sm text-[#17191C] placeholder:text-[#8E8F89] focus:border-[#17191C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2"
                  >
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@empresa.com"
                    className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-4 py-3 text-sm text-[#17191C] placeholder:text-[#8E8F89] focus:border-[#17191C]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2"
                >
                  Tipo de projeto
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-4 py-3 text-sm text-[#17191C] focus:border-[#17191C]"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-[#777873] mb-2"
                >
                  Descrição da necessidade
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte brevemente qual problema deseja resolver, o objetivo do projeto e o momento atual."
                  className="w-full border border-[#DFDBD2] bg-[#FFFFFF] px-4 py-3 text-sm text-[#17191C] placeholder:text-[#8E8F89] focus:border-[#17191C] resize-y"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#8C3B2B] border-l-2 border-[#8C3B2B] pl-3 py-1"
                >
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-editorial-primary disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "submitting"
                      ? "Enviando..."
                      : hasEndpoint
                        ? "Enviar solicitação"
                        : hasEmail
                          ? "Preparar envio por e-mail"
                          : whatsappBaseUrl
                            ? "Preparar solicitação para WhatsApp"
                            : "Gerar resumo da solicitação"}
                  </span>
                </button>

                <span className="text-[11px] text-[#777873]">
                  Nenhum dado pessoal é armazenado neste site.
                </span>
              </div>

              {status === "sent" && (
                <div
                  role="status"
                  className="border border-[#A58D68] bg-[#FFFFFF] p-4 text-xs text-[#17191C] flex items-center gap-2.5 animate-fade-up"
                >
                  <Check className="h-4 w-4 text-[#A58D68] shrink-0" />
                  <span>
                    Solicitação enviada com sucesso. Obrigado pelo contato!
                  </span>
                </div>
              )}

              {status === "prepared" && (
                <div
                  role="status"
                  className="border border-[#A58D68] bg-[#FFFFFF] p-5 space-y-3 animate-fade-up"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#17191C]">
                      Resumo da solicitação pronto
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {dynamicWhatsAppUrl && (
                        <a
                          href={dynamicWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[#A58D68] bg-[#A58D68] px-3 py-1.5 text-[11px] font-medium text-[#FFFFFF] hover:bg-[#17191C] hover:border-[#17191C] transition-colors"
                        >
                          <MessageSquare className="h-3 w-3" />
                          <span>Enviar pelo WhatsApp</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 border border-[#17191C] bg-[#17191C] px-3 py-1.5 text-[11px] font-medium text-[#F4F2ED] hover:bg-[#A58D68] hover:border-[#A58D68] transition-colors"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copiar resumo</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap break-words bg-[#FAF9F6] border border-[#DFDBD2] p-3.5 font-sans text-xs leading-relaxed text-[#17191C]">
                    {composedBrief}
                  </pre>
                  {!hasEndpoint && !hasEmail && !whatsappBaseUrl && (
                    <p className="text-[11px] text-[#777873]">
                      O envio automático ainda não foi vinculado a um e-mail ou
                      endpoint. Copie este resumo para encaminhar pelo seu canal
                      preferido assim que os dados de contato forem configurados.
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
