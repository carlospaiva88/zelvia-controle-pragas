import {
  environmentProfiles,
  faqItems,
  problemSignals,
  processSteps,
  safetyGuidelines,
  services,
} from "@/data/landing";
import { describe, expect, it } from "vitest";

describe("dados da landing page", () => {
  it("mantém todas as coleções principais preenchidas", () => {
    expect(problemSignals.length).toBeGreaterThan(0);
    expect(services.length).toBeGreaterThan(0);
    expect(processSteps.length).toBeGreaterThan(0);
    expect(environmentProfiles.length).toBeGreaterThan(0);
    expect(safetyGuidelines.length).toBeGreaterThan(0);
    expect(faqItems.length).toBeGreaterThan(0);
  });

  it("não possui perguntas duplicadas no FAQ", () => {
    const questions = faqItems.map(
      (item) => item.question,
    );

    const uniqueQuestions = new Set(questions);

    expect(uniqueQuestions.size).toBe(
      questions.length,
    );
  });

  it("não possui números duplicados nos serviços", () => {
    const serviceNumbers = services.map(
      (service) => service.number,
    );

    const uniqueNumbers = new Set(
      serviceNumbers,
    );

    expect(uniqueNumbers.size).toBe(
      serviceNumbers.length,
    );
  });
});