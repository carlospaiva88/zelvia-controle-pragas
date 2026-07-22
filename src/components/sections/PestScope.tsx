import {
  PestIcon,
  type PestIconName,
} from "@/components/ui/PestIcon";

import { Container } from "@/components/ui/Container";

const pests: Array<{
  label: string;
  type: PestIconName;
}> = [
  {
    label: "Baratas",
    type: "cockroach",
  },
  {
    label: "Formigas",
    type: "ant",
  },
  {
    label: "Cupins",
    type: "termite",
  },
  {
    label: "Roedores",
    type: "rodent",
  },
  {
    label: "Pulgas",
    type: "flea",
  },
  {
    label: "Carrapatos",
    type: "tick",
  },
];

export function PestScope() {
  return (
    <section
      aria-labelledby="pest-scope-title"
      className="pest-scope"
    >
      <Container className="pest-scope__layout">
        <div className="pest-scope__heading">
          <span>Ocorrências atendidas</span>

          <h2 id="pest-scope-title">
            Controle direcionado aos sinais encontrados.
          </h2>
        </div>

        <div className="pest-scope__items">
          {pests.map((pest) => (
            <div className="pest-scope__item" key={pest.label}>
              <span className="pest-scope__icon">
                <PestIcon
                  title={pest.label}
                  type={pest.type}
                />
              </span>

              <span>{pest.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}