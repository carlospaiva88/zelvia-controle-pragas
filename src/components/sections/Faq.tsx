import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/landing";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OperationalIcon } from "@/components/ui/OperationalIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Faq() {
  return (
    <section className="faq faq--premium" id="faq">
      <Container className="faq-premium__layout">
        <div className="faq-premium__introduction">
          <SectionHeader
            description="As respostas abaixo são orientações gerais. As instruções definitivas dependem da avaliação, do método e do ambiente."
            eyebrow="Perguntas frequentes"
            title="Informação clara antes do atendimento."
          />

          <div className="faq-premium__support">
            <span className="faq-premium__support-icon">
              <OperationalIcon type="contact" />
            </span>

            <div>
              <span>Atendimento direto</span>

              <strong>
                Não encontrou a resposta que precisava?
              </strong>

              <p>
                Descreva a situação e converse pelo WhatsApp.
              </p>
            </div>

            <Button
              href={siteConfig.contact.whatsappUrl}
              rel="noreferrer"
              size="md"
              target="_blank"
              variant="secondary"
            >
              Tirar uma dúvida
            </Button>
          </div>
        </div>

        <div className="faq-premium__list">
          <div className="faq-premium__list-header">
            <span>Dúvidas comuns</span>
            <span>{faqItems.length} respostas</span>
          </div>

          {faqItems.map((item, index) => (
            <details
              className="faq-item faq-item--premium"
              key={item.question}
            >
              <summary>
                <span className="faq-item__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="faq-item__question">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className="faq-item__icon"
                >
                  <span />
                  <span />
                </span>
              </summary>

              <div className="faq-item-premium__answer">
                <span>Orientação geral</span>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}