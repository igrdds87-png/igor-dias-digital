import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0d0c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: "IGOR DIAS DIGITAL — Sistemas que resolvem",
    template: "%s | IGOR DIAS DIGITAL",
  },
  description:
    "IGOR DIAS DIGITAL — sistemas, automações e experiências digitais criadas a partir de problemas reais.",
  applicationName: siteConfig.brand.name,
  authors: [{ name: siteConfig.brand.owner }],
  creator: siteConfig.brand.owner,
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    title: "IGOR DIAS DIGITAL — Sistemas que resolvem",
    description:
      "Sistemas, automações e experiências digitais que nascem de necessidades concretas — e chegam a soluções que funcionam.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IGOR DIAS DIGITAL — Sistemas que resolvem",
    description:
      "Sistemas, automações e experiências digitais criadas a partir de problemas reais.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${dmMono.variable}`}>
      <body>
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#d6fb4d] focus:text-[#0b0d0c] focus:px-4 focus:py-2 focus:text-xs focus:font-bold"
        >
          Pular para o conteúdo principal
        </a>
        <div className="page-noise" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
