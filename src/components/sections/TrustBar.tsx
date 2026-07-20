import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

interface TrustItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const trustItems: TrustItem[] = [
  {
    title: "Residencial e empresarial",
    description: "Atendimento planejado para diferentes ambientes.",
    icon: (
      <svg fill="none" viewBox="0 0 28 28">
        <path
          d="M3 13.2 14 4l11 9.2V25H3V13.2Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10.5 25v-7h7v7"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "Cobertura regional",
    description: "Goiânia, Aparecida e Região Metropolitana.",
    icon: (
      <svg fill="none" viewBox="0 0 28 28">
        <path
          d="M14 25s8-6.85 8-14a8 8 0 1 0-16 0c0 7.15 8 14 8 14Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="14"
          cy="11"
          r="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "Orientação em cada etapa",
    description: "Informações antes e depois do atendimento.",
    icon: (
      <svg fill="none" viewBox="0 0 28 28">
        <path
          d="M14 3 24 7v7.6c0 5.1-3.3 9.1-10 11.4C7.3 23.7 4 19.7 4 14.6V7l10-4Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="m9.5 14.2 3 3 6-7"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

export function TrustBar() {
  return (
    <section aria-label="Diferenciais da Zelvia" className="trust-bar">
      <Container>
        <ul className="trust-bar__list">
          {trustItems.map((item, index) => (
            <li className="trust-bar__item" key={item.title}>
              <span className="trust-bar__number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span aria-hidden="true" className="trust-bar__icon">
                {item.icon}
              </span>

              <span className="trust-bar__content">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}