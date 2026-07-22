export interface QuoteRequestData {
  name: string;
  phone: string;
  location: string;
  propertyType: string;
  problem: string;
  preferredPeriod?: string;
}

function normalizeValue(value: string): string {
  return value.trim();
}

export function buildQuoteMessage(
  data: QuoteRequestData,
): string {
  const name = normalizeValue(data.name);
  const phone = normalizeValue(data.phone);
  const location = normalizeValue(data.location);
  const propertyType = normalizeValue(data.propertyType);
  const problem = normalizeValue(data.problem);

  const preferredPeriod =
    normalizeValue(data.preferredPeriod ?? "") ||
    "Não informado";

  return [
    "Olá! Acessei o site da Zelvia e gostaria de solicitar uma avaliação.",
    "",
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `Cidade ou bairro: ${location}`,
    `Tipo de imóvel: ${propertyType}`,
    `Situação observada: ${problem}`,
    `Melhor período para contato: ${preferredPeriod}`,
  ].join("\n");
}

export function buildWhatsappUrl(
  whatsappNumber: string,
  message: string,
): string {
  const normalizedNumber = whatsappNumber.replace(/\D/g, "");

  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(
    message,
  )}`;
}