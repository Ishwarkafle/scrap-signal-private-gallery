export function toggleTheme() {
  const root = document.documentElement;
  const cur = root.getAttribute("data-theme");
  let next = cur === "dark" ? "light" : "dark";
  if (!cur) next = window.matchMedia("(prefers-color-scheme: dark)").matches ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* private mode */
  }
}

// Runs before first paint so the saved colour scheme never flashes.
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
