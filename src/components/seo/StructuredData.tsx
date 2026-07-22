import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/landing";

const websiteId = `${siteConfig.url}/#website`;
const webpageId = `${siteConfig.url}/#webpage`;
const faqId = `${siteConfig.url}/#faq`;

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "pt-BR",
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: siteConfig.url,
      name: "Zelvia | Controle de Pragas em Goiânia",
      description: siteConfig.description,
      isPartOf: {
        "@id": websiteId,
      },
      inLanguage: "pt-BR",
    },
    {
      "@type": "FAQPage",
      "@id": faqId,
      url: `${siteConfig.url}/#faq`,
      isPartOf: {
        "@id": websiteId,
      },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export function StructuredData() {
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: json,
      }}
      type="application/ld+json"
    />
  );
}