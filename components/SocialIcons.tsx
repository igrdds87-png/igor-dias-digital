import { siteConfig, getWhatsAppUrl } from "@/config/site";

interface SocialIconsProps {
  variant?: "sidebar" | "footer" | "mobile";
  className?: string;
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M9.4 8.9c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.1.2-.2.4 0 .6.4.8 1.1 1.5 1.9 1.9.2.1.4.1.6 0l.6-.5c.2-.2.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.8-.5.3-1.2.4-2 .2-1.2-.3-2.6-1.1-3.8-2.3-1.2-1.2-2-2.6-2.3-3.8-.2-.8-.1-1.5.2-2Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SocialIcons({
  variant = "sidebar",
  className = "",
}: SocialIconsProps) {
  const whatsappUrl = getWhatsAppUrl();
  const instagramUrl = siteConfig.social.instagramUrl;

  const baseBtn =
    "inline-flex items-center justify-center h-8 w-8 rounded-full text-[#5C5B56] hover:text-[#141413] hover:bg-[#EAE7DF] transition-colors active:scale-95";

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`.trim()}
      aria-label="Links sociais"
    >
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp"
          title="WhatsApp"
          className={baseBtn}
        >
          <WhatsAppIcon className="h-[17px] w-[17px]" />
        </a>
      )}

      {instagramUrl ? (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir perfil no Instagram"
          title="Instagram"
          className={baseBtn}
        >
          <InstagramIcon className="h-[17px] w-[17px]" />
        </a>
      ) : (
        variant !== "footer" && (
          <span
            aria-label="Instagram (endereço ainda não configurado)"
            title="Instagram — configure em config/site.ts"
            className="inline-flex items-center justify-center h-8 w-8 rounded-full text-[#5C5B56]/40 cursor-not-allowed select-none"
          >
            <InstagramIcon className="h-[17px] w-[17px]" />
          </span>
        )
      )}
    </div>
  );
}
