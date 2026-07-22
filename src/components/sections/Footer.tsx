import { siteConfig } from "@/config/site";

import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link aria-label="Ir para o início" href="/#inicio">
              <Logo />
            </Link>

            <p>
              Proteção técnica para residências, empresas e condomínios em
              Goiânia e Região Metropolitana.
            </p>

            <span className="site-footer__demonstrative">
              Projeto demonstrativo desenvolvido pela Estilo Digital.
            </span>
          </div>

          <div className="site-footer__navigation">
            <span>Navegação</span>

            <nav aria-label="Navegação do rodapé">
              {siteConfig.navigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}

              <Link href="/#orcamento">Solicitar avaliação</Link>
            </nav>
          </div>

          <div className="site-footer__contact">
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

            <p>{siteConfig.businessHours.weekdays}</p>
            <p>{siteConfig.businessHours.saturday}</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            © {currentYear} Zelvia Controle de Pragas. Marca demonstrativa.
          </span>

          <div>
            <a href="/politica-de-privacidade">Política de privacidade</a>

            <Link
              href="https://estilo-digital.vercel.app/"
              rel="noreferrer"
              target="_blank"
            >
              Criado pela Estilo Digital
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}