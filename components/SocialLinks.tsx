import { CodeXml, Camera, Mail, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
export function SocialLinks() {
  const links = [
    { label: "WhatsApp", href: getWhatsAppUrl(), Icon: MessageCircle },
    { label: "Instagram", href: siteConfig.contact.instagram, Icon: Camera },
    { label: "GitHub", href: siteConfig.contact.github, Icon: CodeXml },
    { label: "E-mail", href: siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null, Icon: Mail },
  ];
  return <div className="social-links">{links.map(({label, href, Icon}) => href && <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer"><Icon size={20} aria-hidden="true" /></a>)}</div>;
}
