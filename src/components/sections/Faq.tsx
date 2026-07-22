import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqItems } from "@/data/landing";

type FaqItem = (typeof faqItems)[number];

export function Faq() {
  return (
    <section className="faq" id="faq">
      <Container className="faq__layout">
        <div className="faq__introduction">
          <SectionHeader
            description="As respostas abaixo são orientações gerais. As instruções definitivas dependem da avaliação, do método e do ambiente."
            eyebrow="Perguntas frequentes"
            title="Informação clara antes do atendimento."
          />

          <div className="faq__note">
            <span aria-hidden="true">?</span>

            <p>
              Não encontrou sua dúvida? Utilize o formulário ou fale
              diretamente pelo WhatsApp.
            </p>
          </div>
        </div>

        <div className="faq__list">
          {faqItems.map((item: FaqItem, index: number) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-item__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="faq-item__question">
                  {item.question}
                </span>

                <span aria-hidden="true" className="faq-item__icon">
                  <span />
                  <span />
                </span>
              </summary>

              <div className="faq-item__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}