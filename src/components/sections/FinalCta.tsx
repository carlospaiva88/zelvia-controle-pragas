import { siteConfig } from "@/config/site";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  OperationalIcon,
  type OperationalIconName,
} from "@/components/ui/OperationalIcon";

const finalCtaItems: Array<{
  label: string;
  icon: OperationalIconName;
}> = [
  {
    label: "Atendimento residencial",
    icon: "care",
  },
  {
    label: "Soluções para empresas",
    icon: "plan",
  },
  {
    label: "Avaliação orientada",
    icon: "inspect",
  },
];

export function FinalCta() {
  return (
    <section className="final-cta final-cta--premium">
      <Container className="final-cta-premium__layout">
        <div className="final-cta-premium__content">
          <span className="final-cta-premium__eyebrow">
            Atendimento em Goiânia e região
          </span>

          <h2>
            Descreva os sinais e dê o primeiro passo para proteger o ambiente.
          </h2>

          <p>
            Consulte a disponibilidade para sua região e receba uma orientação
            inicial sobre o atendimento.
          </p>

          <div className="final-cta-premium__items">
            {finalCtaItems.map((item) => (
              <div key={item.label}>
                <span>
                  <OperationalIcon type={item.icon} />
                </span>

                <strong>{item.label}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="final-cta-premium__contact">
          <span className="final-cta-premium__contact-code">
            ZV / CONTATO
          </span>

          <h3>
            Solicite uma avaliação inicial.
          </h3>

          <p>
            Escolha entre uma mensagem rápida ou uma solicitação mais
            detalhada.
          </p>

          <div className="final-cta-premium__actions">
            <Button
              href={siteConfig.contact.whatsappUrl}
              rel="noreferrer"
              size="lg"
              target="_blank"
            >
              Falar pelo WhatsApp
            </Button>

            <Button
              href="#orcamento"
              size="lg"
              variant="secondary"
            >
              Preencher formulário
            </Button>
          </div>
        </aside>
      </Container>
    </section>
  );
}