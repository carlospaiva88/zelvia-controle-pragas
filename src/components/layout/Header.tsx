import { siteConfig } from "@/config/site";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a
          aria-label="Ir para o início da página"
          className="site-header__brand"
          href="/#inicio"
        >
          <Logo />
        </a>

        <nav
          aria-label="Navegação principal"
          className="site-header__navigation"
        >
          {siteConfig.navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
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
      </Container>
    </header>
  );
}