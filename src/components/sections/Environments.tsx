import { siteConfig } from "@/config/site";
import { environmentProfiles } from "@/data/landing";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Environments() {
  return (
    <section className="environments" id="areas">
      <Container>
        <div className="environments__heading">
          <SectionHeader
            description="A estratégia precisa considerar o uso do local, as pessoas envolvidas e o impacto do atendimento na rotina."
            eyebrow="Ambientes atendidos"
            title="Cada espaço exige uma leitura diferente."
          />

          <span className="environments__heading-code">ZV / 02</span>
        </div>

        <div className="environments__grid">
          {environmentProfiles.map((profile) => (
            <article
              className={`environment-panel environment-panel--${profile.variant}`}
              key={profile.code}
            >
              <div className="environment-panel__header">
                <span>{profile.code}</span>
                <span>{profile.label}</span>
              </div>

              <div className="environment-panel__content">
                <h3>{profile.title}</h3>
                <p>{profile.description}</p>
              </div>

              <ul className="environment-panel__list">
                {profile.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="environment-panel__note">
                <span>Orientação</span>
                <p>{profile.note}</p>
              </div>

              <div
                aria-hidden="true"
                className="environment-panel__geometry"
              >
                <span />
                <span />
                <span />
              </div>
            </article>
          ))}
        </div>

        <div className="coverage">
          <div className="coverage__identification">
            <span className="coverage__code">GO / RM</span>

            <div>
              <span>Área demonstrativa de atendimento</span>
              <strong>Goiânia e Região Metropolitana</strong>
            </div>
          </div>

          <div className="coverage__locations">
            <span>Goiânia</span>
            <span>Aparecida de Goiânia</span>
            <span>Região Metropolitana</span>
          </div>

          <Button
            href={siteConfig.contact.whatsappUrl}
            rel="noreferrer"
            size="md"
            target="_blank"
            variant="secondary"
          >
            Consultar atendimento
          </Button>
        </div>
      </Container>
    </section>
  );
}