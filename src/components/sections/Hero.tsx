import { siteConfig } from "@/config/site";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InspectionVisual } from "@/components/ui/InspectionVisual";

export function Hero() {
  return (
    <section className="hero hero--inspection" id="inicio">
      <Container className="hero__container">
        <div className="hero__content">
          <Badge>
            Controle de pragas em Goiânia e região
          </Badge>

          <span className="hero__service-line">
            Desinsetização
            <span aria-hidden="true" />
            Desratização
            <span aria-hidden="true" />
            Descupinização
          </span>

          <h1 className="hero__title">
            <span>Controle de pragas</span>
            <span>com técnica em</span>
            <span className="hero__title-highlight">
              cada ambiente.
            </span>
          </h1>

          <p className="hero__description">
            Atendimento residencial e empresarial com avaliação dos
            sinais, orientação clara e procedimentos definidos conforme
            cada situação.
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

            <Button
              href="#servicos"
              size="lg"
              variant="secondary"
            >
              Conhecer os serviços
            </Button>
          </div>

          <div className="hero__location">
            <span
              aria-hidden="true"
              className="hero__location-icon"
            >
              <svg fill="none" viewBox="0 0 24 24">
                <path
                  d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <circle
                  cx="12"
                  cy="10"
                  r="2.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </span>

            <span>
              Atendimento em{" "}
              <strong>{siteConfig.location.region}</strong>
            </span>
          </div>
        </div>

        <InspectionVisual />
      </Container>
    </section>
  );
}