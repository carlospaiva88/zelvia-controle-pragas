import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { problemSignals } from "@/data/landing";

export function Diagnosis() {
  return (
    <section className="diagnosis" id="diagnostico">
      <Container className="diagnosis__layout">
        <div className="diagnosis__intro">
          <SectionHeader
            description="Nem toda ocorrência exige a mesma abordagem. O primeiro passo é compreender os sinais, o ambiente e a frequência do problema."
            eyebrow="Antes do procedimento"
            title="O controle começa com uma boa avaliação."
          />

          <div className="diagnosis__technical-note">
            <span className="diagnosis__technical-index">A.01</span>

            <div>
              <strong>Diagnóstico orientado</strong>

              <p>
                O tipo de ambiente, os pontos de acesso e a recorrência ajudam
                a definir o procedimento mais adequado para cada situação.
              </p>
            </div>
          </div>
        </div>

        <div className="diagnosis__signals">
          <div className="diagnosis__signals-header">
            <span>Sinais de atenção</span>
            <span>{problemSignals.length} situações comuns</span>
          </div>

          <div className="diagnosis__signals-list">
            {problemSignals.map((signal, index) => (
              <article className="diagnosis-signal" key={signal.title}>
                <span className="diagnosis-signal__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="diagnosis-signal__content">
                  <h3>{signal.title}</h3>
                  <p>{signal.description}</p>
                </div>

                <span
                  aria-hidden="true"
                  className="diagnosis-signal__indicator"
                />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}