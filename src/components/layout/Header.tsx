import { siteConfig } from "@/config/site";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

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
      </Container>
    </header>
  );
}