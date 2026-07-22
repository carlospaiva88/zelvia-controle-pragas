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
  creator: "Estilo Digital",
  publisher: "Estilo Digital",

  keywords: [
    "controle de pragas em Goiânia",
    "dedetizadora em Goiânia",
    "dedetização em Goiânia",
    "desinsetização",
    "desratização",
    "descupinização",
    "controle de pragas residencial",
    "controle de pragas empresarial",
    "controle de pragas em Aparecida de Goiânia",
  ],

  alternates: {
    canonical: "/",
  },

  manifest: "/manifest.webmanifest",

  icons: {
    icon: [
      {
        url: "/icon",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    apple: [
      {
        url: "/apple-icon",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: "Zelvia Controle de Pragas",
    description: siteConfig.description,
    url: siteConfig.url,

    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zelvia Controle de Pragas — proteção técnica para cada ambiente",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zelvia Controle de Pragas",
    description: siteConfig.description,
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#123f46",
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