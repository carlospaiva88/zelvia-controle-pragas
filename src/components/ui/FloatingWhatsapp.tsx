import { siteConfig } from "@/config/site";

export function FloatingWhatsapp() {
  return (
    <a
      aria-label="Solicitar avaliação pelo WhatsApp"
      className="floating-whatsapp floating-whatsapp--premium"
      href={siteConfig.contact.whatsappUrl}
      rel="noreferrer"
      target="_blank"
    >
      <span
        aria-hidden="true"
        className="floating-whatsapp__icon"
      >
        <svg fill="none" viewBox="0 0 28 28">
          <path
            d="M14 3.5a10.3 10.3 0 0 0-8.9 15.5L3.5 24.5l5.7-1.5A10.4 10.4 0 1 0 14 3.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />

          <path
            d="M10.4 9.2c.3-.7.6-.7 1-.7h.5c.2 0 .4.1.5.5l.9 2.1c.1.3.1.5-.1.8l-.8 1c-.2.2-.1.5 0 .7.5 1 1.3 1.8 2.2 2.4.3.2.5.2.7 0l1.2-1.4c.2-.2.5-.3.8-.1l2 .9c.3.1.5.3.5.6 0 .6-.3 1.8-1.1 2.4-.8.7-1.8 1-3 .7-1.6-.4-3.5-1.4-5.3-3.1-1.4-1.4-2.5-3.1-2.8-4.5-.3-1.1.1-1.8.8-2.3Z"
            fill="currentColor"
          />
        </svg>
      </span>

      <span className="floating-whatsapp__text">
        <small>Atendimento e orçamento</small>
        <strong>Falar pelo WhatsApp</strong>
      </span>

      <span
        aria-hidden="true"
        className="floating-whatsapp-premium__indicator"
      />
    </a>
  );
}