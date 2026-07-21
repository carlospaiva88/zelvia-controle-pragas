import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/landing";

export function Process() {
  return (
    <section className="process" id="processo">
      <Container className="process__layout">
        <div className="process__introduction">
          <SectionHeader
            description="Um atendimento profissional precisa ser compreensível desde o primeiro contato. Cada etapa possui um objetivo e prepara a próxima decisão."
            eyebrow="Como funciona"
            title="Um processo claro do contato ao acompanhamento."
          />

          <div className="process__summary">
            <span>Fluxo Zelvia</span>

            <strong>
              Avaliação, planejamento e orientação em uma jornada organizada.
            </strong>

            <div className="process__summary-status">
              <span aria-hidden="true" />
              Procedimento definido conforme o ambiente
            </div>
          </div>
        </div>

        <ol className="process__steps">
          {processSteps.map((step, index) => (
            <li className="process-step" key={step.number}>
              <div className="process-step__axis">
                <span className="process-step__number">{step.number}</span>

                {index < processSteps.length - 1 ? (
                  <span aria-hidden="true" className="process-step__line" />
                ) : null}
              </div>

              <article className="process-step__content">
                <div>
                  <span className="process-step__detail">{step.detail}</span>
                  <h3>{step.title}</h3>
                </div>

                <p>{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}