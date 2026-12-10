"use client";

import { STUDIO_LINKS } from "@/data/projects";

export function PaesDemo() {
  return (
    <div className="demo-container">
      <p className="demo-note">
        PAES SERVIÇOS / SITE ORIGINAL INCORPORADO · NAVEGAÇÃO REAL · LINKS
        EXTERNOS PODEM ABRIR CANAIS DA EMPRESA
      </p>
      <div className="paes-live-frame">
        <iframe
          src={STUDIO_LINKS.paes}
          title="Site original da PAES Serviços"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}
