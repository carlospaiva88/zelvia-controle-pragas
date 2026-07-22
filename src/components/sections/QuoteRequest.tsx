import { Container } from "@/components/ui/Container";
import { QuoteForm } from "@/components/ui/QuoteForm";

export function QuoteRequest() {
  return (
    <section className="quote-request" id="orcamento">
      <Container className="quote-request__layout">
        <div className="quote-request__introduction">
          <span className="quote-request__eyebrow">
            Solicite uma avaliação
          </span>

          <h2>
            O atendimento começa entendendo o que você observou.
          </h2>

          <p>
            Envie algumas informações iniciais para organizar o primeiro
            contato. A equipe poderá solicitar detalhes adicionais antes de
            definir o atendimento.
          </p>

          <div className="quote-request__points">
            <div>
              <span>01</span>

              <p>
                Informe os sinais, o ambiente e a região onde precisa de
                atendimento.
              </p>
            </div>

            <div>
              <span>02</span>

              <p>
                A mensagem será preparada e aberta diretamente no WhatsApp.
              </p>
            </div>

            <div>
              <span>03</span>

              <p>
                O procedimento e o orçamento serão definidos após o
                entendimento da situação.
              </p>
            </div>
          </div>
        </div>

        <QuoteForm />
      </Container>
    </section>
  );
}