/** Service filter pills on the home page (ported from the original home.js). */
export function initServiceFilters() {
  const filters = document.getElementById("service-filters");
  const cards = document.querySelectorAll<HTMLElement>("#service-cards [data-service]");
  if (!filters || !cards.length) return;
  const onClick = (e: MouseEvent) => {
    const btn = (e.target as HTMLElement).closest("[data-filter]");
    if (!btn) return;
    const key = btn.getAttribute("data-filter");
    filters.querySelectorAll("[data-filter]").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    cards.forEach((c) => {
      c.hidden = key !== "all" && c.getAttribute("data-service") !== key;
    });
  };
  filters.addEventListener("click", onClick);
  return () => filters.removeEventListener("click", onClick);
}
