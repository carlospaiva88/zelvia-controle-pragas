const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5562999999999";

const whatsappMessage = encodeURIComponent(
  "Olá! Acessei o site da Zelvia e gostaria de solicitar uma avaliação.",
);

export const siteConfig = {
  name: "Zelvia Controle de Pragas",
  shortName: "Zelvia",
  description:
    "Controle de pragas com avaliação, orientação e cuidado em cada ambiente, para residências e empresas em Goiânia e região.",
  url: siteUrl,

  location: {
    city: "Goiânia",
    state: "GO",
    region: "Goiânia e Região Metropolitana",
  },

  contact: {
    whatsappNumber,
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
  },

  navigation: [
    {
      label: "Serviços",
      href: "#servicos",
    },
    {
      label: "Como funciona",
      href: "#processo",
    },
    {
      label: "Áreas atendidas",
      href: "#areas",
    },
    {
      label: "Dúvidas",
      href: "#faq",
    },
  ],
} as const;