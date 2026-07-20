import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";

import { siteConfig } from "@/config/site";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Zelvia | Controle de Pragas em Goiânia",
    template: "%s | Zelvia",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  keywords: [
    "controle de pragas em Goiânia",
    "dedetizadora em Goiânia",
    "dedetização",
    "desinsetização",
    "desratização",
    "descupinização",
    "controle de pragas residencial",
    "controle de pragas empresarial",
  ],

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: "Zelvia Controle de Pragas",
    description: siteConfig.description,
    url: siteConfig.url,
  },

  twitter: {
    card: "summary_large_image",
    title: "Zelvia Controle de Pragas",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#123f46",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${inter.variable}`}>
          <a className="skip-link" href="#conteudo-principal">
            Ir para o conteúdo
          </a>

          {children}
      </body>
    </html>
  );
}