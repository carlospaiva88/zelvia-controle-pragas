import Link from "next/link";

import { siteConfig } from "@/config/site";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <Link
          aria-label="Ir para o início da página"
          className="site-header__brand"
          href="/#inicio"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="site-header__navigation"
        >
          {siteConfig.navigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          className="site-header__cta"
          href={siteConfig.contact.whatsappUrl}
          rel="noreferrer"
          size="sm"
          target="_blank"
        >
          Solicitar avaliação
        </Button>

        <a
          aria-label="Solicitar avaliação pelo WhatsApp"
          className="site-header__mobile-cta"
          href={siteConfig.contact.whatsappUrl}
          rel="noreferrer"
          target="_blank"
        >
          <span>Avaliação</span>

          <svg
            aria-hidden="true"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              d="M4 10h11m-4-4 4 4-4 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
            />
          </svg>
        </a>
      </Container>
    </header>
  );
}