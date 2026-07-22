import { siteConfig } from "@/config/site";
import { safetyGuidelines } from "@/data/landing";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  OperationalIcon,
  type OperationalIconName,
} from "@/components/ui/OperationalIcon";

const guidanceIcons: OperationalIconName[] = [
  "plan",
  "care",
  "service",
  "prevent",
];

export function SafetyGuidance() {
  return (
    <section
      className="safety-guidance safety-guidance--premium"
      id="orientacoes"
    >
      <Container className="safety-premium__layout">
        <div className="safety-premium__introduction">
          <span className="safety-premium__eyebrow">
            Preparação e cuidados
          </span>

          <h2>
            Informação clara também faz parte do atendimento.
          </h2>

          <p>
            Antes do procedimento, a equipe orienta como preparar o espaço,
            quando retornar ao ambiente e quais cuidados devem ser mantidos
            depois do serviço.
          </p>

          <div className="safety-premium__notice">
            <span className="safety-premium__notice-icon">
              <OperationalIcon type="care" />
            </span>

            <p>
              As orientações definitivas dependem do método, do ambiente e das
              condições identificadas durante a avaliação.
            </p>
          </div>

          <Button
            href={siteConfig.contact.whatsappUrl}
            rel="noreferrer"
            size="lg"
            target="_blank"
          >
            Solicitar orientação
          </Button>
        </div>

        <div className="safety-premium__content">
          <div className="safety-premium__content-header">
            <span>Cuidados essenciais</span>
            <span>Antes, durante e depois</span>
          </div>

          <div className="safety-premium__grid">
            {safetyGuidelines.map((guideline, index) => (
              <article
                className="safety-premium__card"
                key={guideline.number}
              >
                <div className="safety-premium__card-header">
                  <span className="safety-premium__card-number">
                    {guideline.number}
                  </span>

                  <span className="safety-premium__card-icon">
                    <OperationalIcon
                      title={guideline.title}
                      type={guidanceIcons[index]}
                    />
                  </span>
                </div>

                <h3>{guideline.title}</h3>
                <p>{guideline.description}</p>
              </article>
            ))}
          </div>

          <div className="safety-premium__footer">
            <span aria-hidden="true" />

            <p>
              Crianças, animais, utensílios e áreas de circulação devem ser
              considerados durante o planejamento do atendimento.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}