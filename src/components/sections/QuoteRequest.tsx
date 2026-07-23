import { Container } from "@/components/ui/Container";
import {
  OperationalIcon,
  type OperationalIconName,
} from "@/components/ui/OperationalIcon";
import { QuoteForm } from "@/components/ui/QuoteForm";

const requestSteps: Array<{
  number: string;
  title: string;
  description: string;
  icon: OperationalIconName;
}> = [
  {
    number: "01",
    title: "Conte o que observou",
    description:
      "Informe os sinais percebidos, o tipo de imóvel e a região do atendimento.",
    icon: "contact",
  },
  {
    number: "02",
    title: "Organizamos a solicitação",
    description:
      "Os dados serão reunidos em uma mensagem clara para o primeiro contato.",
    icon: "plan",
  },
  {
    number: "03",
    title: "Continue pelo WhatsApp",
    description:
      "A mensagem será aberta para revisão antes de ser enviada por você.",
    icon: "service",
  },
];

export function QuoteRequest() {
  return (
    <section
      className="quote-request quote-request--premium"
      id="orcamento"
    >
      <Container className="quote-request-premium__layout">
        <div className="quote-request-premium__introduction">
          <span className="quote-request-premium__eyebrow">
            Solicite uma avaliação
          </span>

          <h2>
            O atendimento começa entendendo o que você observou.
          </h2>

          <p>
            Envie algumas informações iniciais para organizar o primeiro
            contato. O procedimento e o orçamento serão definidos depois do
            entendimento da situação.
          </p>

          <div className="quote-request-premium__steps">
            {requestSteps.map((step) => (
              <article
                className="quote-request-premium__step"
                key={step.number}
              >
                <span className="quote-request-premium__step-number">
                  {step.number}
                </span>

                <span className="quote-request-premium__step-icon">
                  <OperationalIcon
                    title={step.title}
                    type={step.icon}
                  />
                </span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="quote-request-premium__privacy">
            <span aria-hidden="true" />

            <p>
              O formulário apenas prepara a mensagem no navegador. Nenhuma
              informação é armazenada pelo site nesta versão.
            </p>
          </div>
        </div>

        <QuoteForm />
      </Container>
    </section>
  );
}