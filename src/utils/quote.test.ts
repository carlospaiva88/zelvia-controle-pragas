import {
  buildQuoteMessage,
  buildWhatsappUrl,
} from "@/utils/quote";
import { describe, it,expect } from "vitest";

describe("buildQuoteMessage", () => {
  it("monta a mensagem completa da solicitação", () => {
    const message = buildQuoteMessage({
      name: "Carlos",
      phone: "(62) 99999-9999",
      location: "Setor Bueno",
      propertyType: "Apartamento",
      problem: "Presença recorrente de formigas",
      preferredPeriod: "Tarde",
    });

    expect(message).toContain(
      "Nome: Carlos",
    );

    expect(message).toContain(
      "Telefone: (62) 99999-9999",
    );

    expect(message).toContain(
      "Cidade ou bairro: Setor Bueno",
    );

    expect(message).toContain(
      "Tipo de imóvel: Apartamento",
    );

    expect(message).toContain(
      "Situação observada: Presença recorrente de formigas",
    );

    expect(message).toContain(
      "Melhor período para contato: Tarde",
    );
  });

  it("utiliza uma descrição padrão quando o período não é informado", () => {
    const message = buildQuoteMessage({
      name: "Ana",
      phone: "62999999999",
      location: "Goiânia",
      propertyType: "Casa",
      problem: "Sinais no quintal",
      preferredPeriod: "",
    });

    expect(message).toContain(
      "Melhor período para contato: Não informado",
    );
  });

  it("remove espaços externos dos campos", () => {
    const message = buildQuoteMessage({
      name: "  Marina  ",
      phone: "  62988888888  ",
      location: "  Aparecida de Goiânia  ",
      propertyType: "  Comércio  ",
      problem: "  Ocorrência no depósito  ",
    });

    expect(message).toContain(
      "Nome: Marina",
    );

    expect(message).toContain(
      "Telefone: 62988888888",
    );

    expect(message).toContain(
      "Cidade ou bairro: Aparecida de Goiânia",
    );

    expect(message).toContain(
      "Tipo de imóvel: Comércio",
    );
  });
});

describe("buildWhatsappUrl", () => {
  it("normaliza o número e codifica a mensagem", () => {
    const url = buildWhatsappUrl(
      "+55 (62) 99999-9999",
      "Olá! Preciso de uma avaliação.",
    );

    expect(url).toBe(
      "https://wa.me/5562999999999?text=Ol%C3%A1!%20Preciso%20de%20uma%20avalia%C3%A7%C3%A3o.",
    );
  });
});