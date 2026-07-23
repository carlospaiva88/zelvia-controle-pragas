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
      aria-describedby="quote-form-data-note"
      className="quote-form quote-form--premium"
      onSubmit={handleSubmit}
    >
      <div className="quote-form-premium__heading">
        <div>
          <span>Solicitação inicial</span>

          <strong>
            Conte brevemente o que está acontecendo.
          </strong>
        </div>

        <span className="quote-form-premium__status">
          Formulário rápido
        </span>
      </div>

      <fieldset className="quote-form-premium__fieldset">
        <legend className="quote-form-premium__legend">
          <span className="quote-form-premium__legend-number">
            01
          </span>

          <span className="quote-form-premium__legend-copy">
            <strong>Seus dados</strong>
            <small>Informações para o primeiro contato</small>
          </span>
        </legend>

        <div className="quote-form-premium__grid">
          <label className="form-field">
            <span>Nome</span>

            <input
              autoComplete="name"
              maxLength={80}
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
              maxLength={24}
              name="phone"
              placeholder="(62) 99999-9999"
              required
              type="tel"
            />
          </label>

          <label className="form-field form-field--full">
            <span>Cidade ou bairro</span>

            <input
              autoComplete="address-level2"
              maxLength={120}
              name="location"
              placeholder="Informe a região do atendimento"
              required
              type="text"
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="quote-form-premium__fieldset">
        <legend className="quote-form-premium__legend">
          <span className="quote-form-premium__legend-number">
            02
          </span>

          <span className="quote-form-premium__legend-copy">
            <strong>Ambiente e situação</strong>
            <small>Ajude a equipe a compreender o cenário</small>
          </span>
        </legend>

        <div className="quote-form-premium__grid">
          <label className="form-field form-field--full">
            <span>Tipo de imóvel</span>

            <select
              defaultValue=""
              name="propertyType"
              required
            >
              <option disabled value="">
                Selecione o ambiente
              </option>

              <option value="Casa">Casa</option>
              <option value="Apartamento">Apartamento</option>
              <option value="Condomínio">Condomínio</option>
              <option value="Comércio">Comércio</option>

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
              maxLength={1000}
              name="problem"
              placeholder="Descreva os sinais, os locais afetados e há quanto tempo percebeu o problema."
              required
              rows={5}
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="quote-form-premium__fieldset">
        <legend className="quote-form-premium__legend">
          <span className="quote-form-premium__legend-number">
            03
          </span>

          <span className="quote-form-premium__legend-copy">
            <strong>Disponibilidade</strong>
            <small>Uma preferência para o retorno</small>
          </span>
        </legend>

        <div className="quote-form-premium__grid">
          <label className="form-field form-field--full">
            <span>Melhor período para contato</span>

            <select
              defaultValue=""
              name="preferredPeriod"
            >
              <option value="">Sem preferência</option>
              <option value="Manhã">Manhã</option>
              <option value="Tarde">Tarde</option>
              <option value="Noite">Noite</option>
            </select>
          </label>
        </div>
      </fieldset>

      <div className="quote-form-premium__footer">
        <p id="quote-form-data-note">
          Ao continuar, as informações serão adicionadas à mensagem que você
          enviará pelo WhatsApp. Revise o conteúdo antes do envio.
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