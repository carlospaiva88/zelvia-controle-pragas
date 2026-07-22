import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { QuoteForm } from "@/components/ui/QuoteForm";
import { describe, expect, it, vi } from "vitest";

describe("QuoteForm", () => {
  it("apresenta os campos necessários", () => {
    render(<QuoteForm />);

    expect(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "Telefone",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "Cidade ou bairro",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", {
        name: "Tipo de imóvel",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", {
        name: "O que você observou?",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Preparar solicitação",
      }),
    ).toBeInTheDocument();
  });

  it("prepara a solicitação no WhatsApp", async () => {
    const user = userEvent.setup();

    const openSpy = vi
      .spyOn(window, "open")
      .mockImplementation(() => null);

    render(<QuoteForm />);

    await user.type(
      screen.getByRole("textbox", {
        name: "Nome",
      }),
      "Carlos",
    );

    await user.type(
      screen.getByRole("textbox", {
        name: "Telefone",
      }),
      "(62) 99999-9999",
    );

    await user.type(
      screen.getByRole("textbox", {
        name: "Cidade ou bairro",
      }),
      "Setor Bueno",
    );

    await user.selectOptions(
      screen.getByRole("combobox", {
        name: "Tipo de imóvel",
      }),
      "Apartamento",
    );

    await user.type(
      screen.getByRole("textbox", {
        name: "O que você observou?",
      }),
      "Presença recorrente de formigas",
    );

    await user.click(
      screen.getByRole("button", {
        name: "Preparar solicitação",
      }),
    );

    expect(openSpy).toHaveBeenCalledTimes(1);

    const openedUrl = String(openSpy.mock.calls[0][0]);
    const message = new URL(openedUrl).searchParams.get("text");

    expect(openedUrl).toContain("https://wa.me/");
    expect(message).toContain("Nome: Carlos");
    expect(message).toContain("Cidade ou bairro: Setor Bueno");
    expect(message).toContain("Tipo de imóvel: Apartamento");
    expect(message).toContain(
      "Situação observada: Presença recorrente de formigas",
    );
  });
});