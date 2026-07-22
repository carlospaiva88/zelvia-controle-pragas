"use client";

import type { FormEvent } from "react";

import { siteConfig } from "@/config/site";
import {
  buildQuoteMessage,
  buildWhatsappUrl,
} from "@/utils/quote";

function getFormValue(
  formData: FormData,
  field: string,
): string {
  return String(formData.get(field) ?? "").trim();
}

export function QuoteForm() {
  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const message = buildQuoteMessage({
      name: getFormValue(formData, "name"),
      phone: getFormValue(formData, "phone"),
      location: getFormValue(formData, "location"),
      propertyType: getFormValue(
        formData,
        "propertyType",
      ),
      problem: getFormValue(formData, "problem"),
      preferredPeriod: getFormValue(
        formData,
        "preferredPeriod",
      ),
    });

    const url = buildWhatsappUrl(
      siteConfig.contact.whatsappNumber,
      message,
    );

    window.open(
      url,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      className="quote-form"
      onSubmit={handleSubmit}
    >
      <div className="quote-form__heading">
        <span>Solicitação inicial</span>

        <strong>
          Conte brevemente o que está acontecendo.
        </strong>
      </div>

      <div className="quote-form__grid">
        <label className="form-field">
          <span>Nome</span>

          <input
            autoComplete="name"
            name="name"
            placeholder="Como podemos chamar você?"
            required
            type="text"
          />
        </label>

        <label className="form-field">
          <span>Telefone</span>

          <input
            autoComplete="tel"
            inputMode="tel"
            name="phone"
            placeholder="(62) 99999-9999"
            required
            type="tel"
          />
        </label>

        <label className="form-field">
          <span>Cidade ou bairro</span>

          <input
            autoComplete="address-level2"
            name="location"
            placeholder="Informe sua região"
            required
            type="text"
          />
        </label>

        <label className="form-field">
          <span>Tipo de imóvel</span>

          <select
            defaultValue=""
            name="propertyType"
            required
          >
            <option disabled value="">
              Selecione
            </option>

            <option value="Casa">
              Casa
            </option>

            <option value="Apartamento">
              Apartamento
            </option>

            <option value="Condomínio">
              Condomínio
            </option>

            <option value="Comércio">
              Comércio
            </option>

            <option value="Restaurante ou cozinha">
              Restaurante ou cozinha
            </option>

            <option value="Escritório">
              Escritório
            </option>

            <option value="Depósito ou galpão">
              Depósito ou galpão
            </option>

            <option value="Outro ambiente">
              Outro ambiente
            </option>
          </select>
        </label>

        <label className="form-field form-field--full">
          <span>O que você observou?</span>

          <textarea
            name="problem"
            placeholder="Descreva os sinais, os locais afetados e há quanto tempo percebeu o problema."
            required
            rows={5}
          />
        </label>

        <label className="form-field form-field--full">
          <span>Melhor período para contato</span>

          <select
            defaultValue=""
            name="preferredPeriod"
          >
            <option value="">
              Sem preferência
            </option>

            <option value="Manhã">
              Manhã
            </option>

            <option value="Tarde">
              Tarde
            </option>

            <option value="Noite">
              Noite
            </option>
          </select>
        </label>
      </div>

      <div className="quote-form__footer">
        <p>
          Ao continuar, as informações serão
          adicionadas à mensagem que você enviará
          pelo WhatsApp. Este formulário não
          armazena os dados em banco de dados.
        </p>

        <button
          className="button button--primary button--lg"
          type="submit"
        >
          <span>Preparar solicitação</span>

          <svg
            aria-hidden="true"
            className="button__icon"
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
        </button>
      </div>
    </form>
  );
}