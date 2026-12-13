"use client";

import { useEffect, useState, type ReactNode } from "react";

interface EmailLinkProps {
  email: string;
  className?: string;
  ariaLabel?: string;
  title?: string;
  children: ReactNode;
}

export function EmailLink({
  email,
  className,
  ariaLabel,
  title,
  children,
}: EmailLinkProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleClick = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(
        () => setCopied(true),
        () => {}
      );
    }
  };

  return (
    <>
      <a
        href={`mailto:${email}`}
        onClick={handleClick}
        aria-label={ariaLabel ?? `Enviar e-mail para ${email}`}
        title={title ?? email}
        className={className}
      >
        {children}
      </a>

      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[110] rounded-full bg-[#141413] text-[#F5F4F0] border border-white/15 px-4 py-2.5 text-xs font-medium shadow-xl"
        >
          E-mail copiado: {email}
        </div>
      )}
    </>
  );
}
