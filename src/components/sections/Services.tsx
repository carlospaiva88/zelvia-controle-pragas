import { siteConfig } from "@/config/site";
import { services } from "@/data/landing";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const featuredService = services[0];
const remainingServices = services.slice(1);

export function Services() {
  return (
    <section className="services" id="servicos">
      <Container>
        <div className="services__heading">
          <SectionHeader
            description="A solução é definida conforme os sinais encontrados, o perfil do imóvel e as necessidades da operação."
            eyebrow="Serviços"
            title="Procedimentos adequados para diferentes ambientes."
          />

          <div className="services__heading-note">
            <span>Atendimento</span>
            <strong>Residencial, empresarial e condominial</strong>
          </div>
        </div>

        <div className="services__editorial">
          <article className="services-feature">
            <div className="services-feature__top">
              <span className="services-feature__number">
                {featuredService.number}
              </span>

              <span className="services-feature__label">
                Serviço em destaque
              </span>
            </div>

            <div className="services-feature__content">
              <h3>{featuredService.title}</h3>
              <p>{featuredService.description}</p>
            </div>

            <div className="services-feature__details">
              <div>
                <span>Aplicação</span>
                <p>{featuredService.context}</p>
              </div>

              <div>
                <span>Diferencial</span>
                <p>{featuredService.highlight}</p>
              </div>
            </div>

            <div aria-hidden="true" className="services-feature__visual">
              <span className="services-feature__axis" />
              <span className="services-feature__circle" />
              <span className="services-feature__point services-feature__point--one" />
              <span className="services-feature__point services-feature__point--two" />

              <svg fill="none" viewBox="0 0 120 120">
                <path
                  d="M60 12 99 28v31c0 25.7-15.9 46.8-39 57-23.1-10.2-39-31.3-39-57V28l39-16Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

                <path
                  d="M39 61.5 53 75l29-35"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </article>

          <div className="services-list">
            {remainingServices.map((service) => (
              <article className="service-row" key={service.title}>
                <span className="service-row__number">{service.number}</span>

                <div className="service-row__main">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-row__context">
                  <span>Indicado para</span>
                  <p>{service.context}</p>
                </div>

                <span aria-hidden="true" className="service-row__arrow">
                  <svg fill="none" viewBox="0 0 24 24">
                    <path
                      d="M5 12h13m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="services__conversion">
          <div>
            <span className="services__conversion-eyebrow">
              Não encontrou exatamente o seu problema?
            </span>

            <h3>
              Descreva os sinais e receba uma orientação inicial sobre o
              atendimento.
            </h3>
          </div>

          <Button
            href={siteConfig.contact.whatsappUrl}
            rel="noreferrer"
            size="lg"
            target="_blank"
          >
            Falar com a Zelvia
          </Button>
        </div>
      </Container>
    </section>
  );
}