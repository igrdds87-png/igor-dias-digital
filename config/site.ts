export interface ContactConfig {
  /** E-mail comercial (ex.: "contato@seudominio.com.br"). Deixe null se ainda não configurado. */
  email: string | null;
  /** Número do WhatsApp em formato internacional apenas com dígitos (ex.: "5511999999999"). Deixe null se ainda não configurado. */
  whatsappNumber: string | null;
  /** Mensagem inicial padrão para o atalho do WhatsApp. */
  whatsappDefaultMessage: string;
  /** Endpoint opcional (POST JSON) para envio real do formulário de contato (ex.: Formspree, Resend API route). */
  formEndpoint: string | null;
}

export interface SocialConfig {
  /**
   * Endereço completo do Instagram (ex.: "https://instagram.com/seuusuario").
   * Pode ser definido via variável NEXT_PUBLIC_INSTAGRAM_URL ou diretamente aqui.
   * Deixe null enquanto o perfil não estiver configurado.
   */
  instagramUrl: string | null;
}

export interface PortraitConfig {
  /**
   * Caminho da foto real do Igor em /public (ex.: "/images/igor-portrait.jpg").
   * Deixe null para exibir o espaço editorial preparado para receber a fotografia.
   */
  imagePath: string | null;
  alt: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    lineOne: string;
    lineTwo: string;
    signature: string;
    positioning: string;
    owner: string;
    availability: {
      active: boolean;
      label: string;
    };
  };
  seo: {
    siteUrl: string;
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    locale: string;
  };
  contact: ContactConfig;
  social: SocialConfig;
  portrait: PortraitConfig;
}

const cleanEnv = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const siteConfig: SiteConfig = {
  brand: {
    name: "IGOR DIAS DIGITAL",
    lineOne: "IGOR DIAS",
    lineTwo: "DIGITAL",
    signature: "Software. Automação. Experiências digitais.",
    positioning:
      "Estúdio independente de desenvolvimento de soluções digitais sob medida.",
    owner: "Igor Dias",
    availability: {
      active: true,
      label: "Disponível para novos projetos",
    },
  },
  seo: {
    siteUrl:
      cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ??
      "https://igor-dias-digital.vercel.app",
    defaultTitle: "IGOR DIAS DIGITAL — Software, Automação e Experiências Digitais",
    titleTemplate: "%s | IGOR DIAS DIGITAL",
    description:
      "Estúdio independente de desenvolvimento de sistemas personalizados, automação de processos, sites institucionais e experiências digitais sob medida.",
    locale: "pt_BR",
  },
  contact: {
    email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    whatsappNumber:
      cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? "5596992089782",
    whatsappDefaultMessage:
      "Olá, Igor! Visitei o site da IGOR DIAS DIGITAL e gostaria de conversar sobre um projeto.",
    formEndpoint: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT),
  },
  social: {
    instagramUrl:
      cleanEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://instagram.com/igrddsdev",
  },
  portrait: {
    imagePath: "/images/igor-portrait.jpg",
    alt: "Retrato de Igor Dias, fundador da IGOR DIAS DIGITAL",
  },
};

export function getWhatsAppUrl(customMessage?: string): string | null {
  const number = siteConfig.contact.whatsappNumber?.replace(/\D/g, "");
  if (!number) return null;
  const message = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${number}?text=${message}`;
}
