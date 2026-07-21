import { siteConfig } from "@/config/site";
import { safetyGuidelines } from "@/data/landing";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function SafetyGuidance() {
  return (
    <section className="safety-guidance" id="orientacoes">
      <Container className="safety-guidance__layout">
        <div className="safety-guidance__introduction">
          <span className="safety-guidance__eyebrow">
            Orientação e cuidado
          </span>

          <h2>
            Informação clara também faz parte do atendimento.
          </h2>

          <p>
            A preparação e os cuidados posteriores variam conforme o
            procedimento, o ambiente e as condições identificadas durante a
            avaliação.
          </p>

          <div className="safety-guidance__warning">
            <span aria-hidden="true">i</span>

            <p>
              As instruções definitivas devem ser fornecidas pelo profissional
              responsável após a análise da situação.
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

        <div className="safety-guidance__content">
          <div className="safety-guidance__content-header">
            <span>Protocolo informativo</span>
            <span>04 pontos essenciais</span>
          </div>

          <div className="safety-guidance__list">
            {safetyGuidelines.map((guideline) => (
              <article
                className="safety-guideline"
                key={guideline.number}
              >
                <span className="safety-guideline__number">
                  {guideline.number}
                </span>

                <div>
                  <h3>{guideline.title}</h3>
                  <p>{guideline.description}</p>
                </div>

                <span
                  aria-hidden="true"
                  className="safety-guideline__marker"
                />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}