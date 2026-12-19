import { beforeEach, describe, expect, it } from "vitest";
import { initServiceFilters } from "@/lib/home-filters";

describe("Home service filters", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="service-filters">
        <button data-filter="all" aria-pressed="true">All vehicles</button>
        <button data-filter="accident-damaged-car-removal" aria-pressed="false">Accident-damaged</button>
      </div>
      <div id="service-cards">
        <article data-service="scrap-car-removal"></article>
        <article data-service="accident-damaged-car-removal"></article>
      </div>
    `;
  });

  it("shows only the selected vehicle category and restores all cards", () => {
    const cleanup = initServiceFilters();
    const accidentFilter = document.querySelector<HTMLButtonElement>('[data-filter="accident-damaged-car-removal"]');
    const allFilter = document.querySelector<HTMLButtonElement>('[data-filter="all"]');
    const cards = document.querySelectorAll<HTMLElement>("#service-cards [data-service]");

    accidentFilter?.click();
    expect(cards[0]?.hidden).toBe(true);
    expect(cards[1]?.hidden).toBe(false);
    expect(accidentFilter?.getAttribute("aria-pressed")).toBe("true");

    allFilter?.click();
    expect(cards[0]?.hidden).toBe(false);
    expect(cards[1]?.hidden).toBe(false);
    cleanup?.();
  });
});
