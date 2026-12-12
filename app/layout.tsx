import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { SideNav } from "@/components/SideNav";
import { Footer } from "@/components/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F4F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: "IGOR DIAS DIGITAL — Estúdio Digital Independente",
    template: "%s | IGOR DIAS DIGITAL",
  },
  description:
    "Sistemas, automação e experiências digitais que nascem de necessidades concretas. Macapá, AP · Atendimento em todo o Brasil.",
  applicationName: siteConfig.brand.name,
  authors: [{ name: siteConfig.brand.owner }],
  creator: siteConfig.brand.owner,
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    title: "IGOR DIAS DIGITAL — Estúdio Digital Independente",
    description:
      "Sistemas, automação e experiências digitais que nascem de necessidades concretas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IGOR DIAS DIGITAL — Estúdio Digital Independente",
    description:
      "Sistemas, automação e experiências digitais que nascem de necessidades concretas.",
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
    <html
      lang="pt-BR"
      className={`${sora.variable} ${inter.variable} ${dmMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#0047FF] focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-xs focus:font-medium"
        >
          Pular para o conteúdo principal
        </a>
        <SideNav />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
