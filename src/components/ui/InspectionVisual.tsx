import { PestIcon } from "@/components/ui/PestIcon";

export function InspectionVisual() {
  return (
    <div className="inspection-visual">
      <div className="inspection-visual__header">
        <div>
          <span>Inspeção técnica</span>
          <strong>Sinais e pontos de acesso</strong>
        </div>

        <span className="inspection-visual__status">
          Etapa 01
        </span>
      </div>

      <div
        aria-label="Ilustração de uma inspeção técnica em uma cozinha, com uma lupa destacando sinais de insetos próximos ao rodapé"
        className="inspection-visual__scene inspection-visual__scene--magnifier"
        role="img"
      >
        <span className="inspection-visual__scene-label">
          Exemplo de inspeção em cozinha
        </span>

        <div className="inspection-visual__wall">
          <span className="inspection-visual__tile inspection-visual__tile--one" />
          <span className="inspection-visual__tile inspection-visual__tile--two" />
          <span className="inspection-visual__tile inspection-visual__tile--three" />
        </div>

        <div className="inspection-visual__counter" />

        <div className="inspection-visual__cabinet">
          <span />
          <span />
        </div>

        <div className="inspection-visual__baseboard">
          <span className="inspection-visual__access-gap" />
        </div>

        <div
          aria-hidden="true"
          className="inspection-visual__trail"
        >
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div
          aria-hidden="true"
          className="inspection-magnifier"
        >
          <div className="inspection-magnifier__lens">
            <PestIcon type="cockroach" />
          </div>

          <span className="inspection-magnifier__handle" />
        </div>

        <div className="inspection-callout inspection-callout--signal">
          <span>Sinal identificado</span>

          <strong>
            Atividade próxima ao rodapé
          </strong>
        </div>

        <div className="inspection-callout inspection-callout--access">
          <span className="inspection-callout__marker">
            <PestIcon type="ant" />
          </span>

          <div>
            <span>Ponto de acesso</span>
            <strong>Fresta no acabamento</strong>
          </div>
        </div>

        <div className="inspection-callout inspection-callout--moisture">
          <span className="inspection-callout__marker">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 3.5c3.5 4.6 5.4 7.5 5.4 10.1a5.4 5.4 0 1 1-10.8 0C6.6 11 8.5 8.1 12 3.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M9.2 14.1a2.9 2.9 0 0 0 2.7 2.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </span>

          <div>
            <span>Condição favorável</span>
            <strong>Presença de umidade</strong>
          </div>
        </div>
      </div>

      <div className="inspection-visual__footer">
        <div>
          <span>Objetivo</span>

          <strong>
            Identificar sinais e condições favoráveis
          </strong>
        </div>

        <span className="inspection-visual__orientation">
          <span aria-hidden="true" />
          Avaliação antes do procedimento
        </span>
      </div>
    </div>
  );
}