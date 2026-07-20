import { siteConfig } from "@/config/site";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div aria-hidden="true" className="hero__background-grid" />
      <div aria-hidden="true" className="hero__ambient-light" />

      <Container className="hero__grid">
        <div className="hero__content">
          <Badge>Controle de pragas em Goiânia e região</Badge>

          <h1 className="hero__title">
            Proteção técnica
            <span>para cada ambiente.</span>
          </h1>

          <p className="hero__description">
            Atendimento residencial e empresarial com avaliação,
            orientação e procedimentos adequados para cada situação.
          </p>

          <div className="hero__actions">
            <Button
              href={siteConfig.contact.whatsappUrl}
              rel="noreferrer"
              size="lg"
              target="_blank"
            >
              Solicitar avaliação
            </Button>

            <Button href="#servicos" size="lg" variant="ghost">
              Conhecer os serviços
            </Button>
          </div>

          <div className="hero__location">
            <span aria-hidden="true" className="hero__location-marker">
              <svg fill="none" viewBox="0 0 24 24">
                <path
                  d="M12 21s6-5.15 6-11a6 6 0 1 0-12 0c0 5.85 6 11 6 11Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="2.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </span>

            <span>
              Atendimento em{" "}
              <strong>{siteConfig.location.region}</strong>
            </span>
          </div>
        </div>

        <div
          aria-label="Representação visual de avaliação e proteção de ambientes"
          className="hero-visual"
          role="img"
        >
          <div aria-hidden="true" className="hero-visual__grid" />

          <div className="hero-visual__top">
            <span>Protocolo de atendimento</span>
            <strong>01 — Avaliação</strong>
          </div>

          <div className="hero-visual__core">
            <div className="hero-visual__orbit hero-visual__orbit--one" />
            <div className="hero-visual__orbit hero-visual__orbit--two" />

            <div className="hero-visual__shield">
              <svg fill="none" viewBox="0 0 100 112">
                <path
                  d="M50 5 88 20v31c0 25-15.5 45.6-38 56C27.5 96.6 12 76 12 51V20L50 5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />

                <path
                  d="m31 55 12 12 27-30"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <span className="hero-visual__point hero-visual__point--one" />
            <span className="hero-visual__point hero-visual__point--two" />
            <span className="hero-visual__point hero-visual__point--three" />
          </div>

          <div className="hero-visual__footer">
            <div>
              <span>Diagnóstico</span>
              <strong>Ambiente analisado</strong>
            </div>

            <span className="hero-visual__status">
              <span aria-hidden="true" />
              Processo orientado
            </span>
          </div>

          <aside className="hero-visual__floating-card">
            <span>Atendimento</span>
            <strong>Residencial e empresarial</strong>

            <div className="hero-visual__floating-line">
              <span />
              <span />
              <span />
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}