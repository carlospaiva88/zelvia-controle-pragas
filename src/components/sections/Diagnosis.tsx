import { Container } from "@/components/ui/Container";
import {
  OperationalIcon,
  type OperationalIconName,
} from "@/components/ui/OperationalIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { problemSignals } from "@/data/landing";

const signalIcons: OperationalIconName[] = [
  "inspect",
  "entry",
  "repeat",
  "prevent",
];

export function Diagnosis() {
  return (
    <section
      className="diagnosis diagnosis--premium"
      id="diagnostico"
    >
      <Container>
        <div className="diagnosis-premium__heading">
          <SectionHeader
            description="Nem toda ocorrência exige a mesma abordagem. O primeiro passo é compreender os sinais, o ambiente e a frequência do problema."
            eyebrow="Antes do procedimento"
            title="O controle começa com uma boa avaliação."
          />

          <div className="diagnosis-premium__heading-note">
            <span>Leitura técnica do ambiente</span>

            <strong>
              Sinais, acessos e condições favoráveis precisam ser analisados
              em conjunto.
            </strong>
          </div>
        </div>

        <div className="diagnosis-premium__board">
          <aside className="diagnosis-premium__summary">
            <span className="diagnosis-premium__summary-code">
              D.01
            </span>

            <div className="diagnosis-premium__summary-content">
              <span>Diagnóstico orientado</span>

              <h3>
                Antes de definir o procedimento, precisamos entender o
                ambiente.
              </h3>

              <p>
                A avaliação considera onde os sinais aparecem, como o espaço é
                utilizado e quais condições podem favorecer a recorrência.
              </p>
            </div>

            <div className="diagnosis-premium__factors">
              <div>
                <span>01</span>
                <strong>Sinais</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Acessos</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Condições</strong>
              </div>
            </div>
          </aside>

          <div className="diagnosis-premium__signals">
            <div className="diagnosis-premium__signals-header">
              <span>Sinais de atenção</span>
              <span>{problemSignals.length} situações comuns</span>
            </div>

            {problemSignals.map((signal, index) => (
              <article
                className="diagnosis-premium__signal"
                key={signal.title}
              >
                <span className="diagnosis-premium__signal-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="diagnosis-premium__signal-icon">
                  <OperationalIcon
                    title={signal.title}
                    type={signalIcons[index]}
                  />
                </span>

                <div>
                  <h3>{signal.title}</h3>
                  <p>{signal.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}