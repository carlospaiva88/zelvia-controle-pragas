import { siteConfig } from "@/config/site";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta() {
  return (
    <section className="final-cta">
      <Container className="final-cta__layout">
        <div className="final-cta__content">
          <span className="final-cta__eyebrow">
            Atendimento em Goiânia e região
          </span>

          <h2>
            Proteja seu ambiente com uma avaliação bem orientada.
          </h2>

          <p>
            Descreva a situação e consulte a disponibilidade de atendimento
            para sua região.
          </p>
        </div>

        <div className="final-cta__actions">
          <Button
            href={siteConfig.contact.whatsappUrl}
            rel="noreferrer"
            size="lg"
            target="_blank"
            variant="secondary"
          >
            Falar pelo WhatsApp
          </Button>

          <a className="final-cta__phone" href="#orcamento">
            <span>Solicitação detalhada</span>
            <strong>Preencher formulário</strong>
          </a>
        </div>

        <div aria-hidden="true" className="final-cta__geometry">
          <span />
          <span />
          <span />
        </div>
      </Container>
    </section>
  );
}