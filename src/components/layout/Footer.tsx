import Link from "next/link";

import { siteConfig } from "@/config/site";

import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const serviceLinks = [
  "Desinsetização",
  "Desratização",
  "Descupinização",
  "Controle preventivo",
  "Empresas e condomínios",
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer site-footer--premium">
      <Container>
        <div className="site-footer-premium__top">
          <div className="site-footer-premium__brand">
            <Link
              aria-label="Ir para o início"
              href="/#inicio"
            >
              <Logo />
            </Link>

            <p>
              Controle de pragas com avaliação, orientação e cuidado em cada
              ambiente.
            </p>

            <div className="site-footer-premium__region">
              <span aria-hidden="true" />

              <strong>
                {siteConfig.location.region}
              </strong>
            </div>
          </div>

          <div className="site-footer-premium__column">
            <span>Navegação</span>

            <nav aria-label="Navegação do rodapé">
              {siteConfig.navigation.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}

              <Link href="/#orcamento">
                Solicitar avaliação
              </Link>
            </nav>
          </div>

          <div className="site-footer-premium__column">
            <span>Serviços</span>

            <nav aria-label="Serviços">
              {serviceLinks.map((service) => (
                <Link href="/#servicos" key={service}>
                  {service}
                </Link>
              ))}
            </nav>
          </div>

          <div className="site-footer-premium__contact">
            <span>Contato demonstrativo</span>

            <a
              href={siteConfig.contact.whatsappUrl}
              rel="noreferrer"
              target="_blank"
            >
              {siteConfig.contact.whatsappDisplay}
            </a>

            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>

            <div>
              <p>{siteConfig.businessHours.weekdays}</p>
              <p>{siteConfig.businessHours.saturday}</p>
            </div>
          </div>
        </div>

        <div className="site-footer-premium__notice">
          <span>Projeto demonstrativo</span>

          <p>
            A Zelvia é uma marca fictícia criada para apresentar uma solução
            comercial da Estilo Digital para empresas de controle de pragas.
          </p>
        </div>

        <div className="site-footer-premium__bottom">
          <span>
            © {currentYear} Zelvia Controle de Pragas. Marca demonstrativa.
          </span>

          <div>
            <Link href="/politica-de-privacidade">
              Política de privacidade
            </Link>

            <a
              href="https://estilo-digital.vercel.app/"
              rel="noreferrer"
              target="_blank"
            >
              Criado pela Estilo Digital
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}