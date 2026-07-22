import { Container } from "@/components/ui/Container";
import {
  OperationalIcon,
  type OperationalIconName,
} from "@/components/ui/OperationalIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/landing";

const processIcons: OperationalIconName[] = [
  "contact",
  "inspect",
  "inspect",
  "plan",
  "service",
  "repeat",
];

const processPhases = [
  "Entendimento",
  "Entendimento",
  "Avaliação",
  "Planejamento",
  "Execução",
  "Continuidade",
];

export function Process() {
  return (
    <section className="process process--premium" id="processo">
      <Container>
        <div className="process-premium__heading">
          <SectionHeader
            description="Cada etapa prepara a próxima decisão, reduz dúvidas e organiza o atendimento desde o primeiro contato."
            eyebrow="Como funciona"
            title="Uma jornada clara do contato ao acompanhamento."
          />

          <div className="process-premium__summary">
            <span>Fluxo Zelvia</span>

            <strong>
              6 etapas organizadas para compreender, planejar e acompanhar.
            </strong>
          </div>
        </div>

        <ol className="process-premium__timeline">
          {processSteps.map((step, index) => (
            <li
              className="process-premium__step"
              key={step.number}
            >
              <span className="process-premium__number">
                {step.number}
              </span>

              <span className="process-premium__icon">
                <OperationalIcon
                  title={step.title}
                  type={processIcons[index]}
                />
              </span>

              <div className="process-premium__content">
                <span className="process-premium__phase">
                  {processPhases[index]}
                </span>

                <h3>{step.title}</h3>
              </div>

              <div className="process-premium__description">
                <p>{step.description}</p>
                <span>{step.detail}</span>
              </div>
            </li>
          ))}
        </ol>

        <div className="process-premium__closing">
          <span aria-hidden="true" />

          <p>
            O procedimento é definido conforme os sinais encontrados, as
            características do ambiente e as orientações necessárias.
          </p>
        </div>
      </Container>
    </section>
  );
}