export type PublicConfig = { supabaseUrl: string; supabaseKey: string; cartoKey: string };
declare global { interface Window { __CAR_SCRAP_CONFIG__?: PublicConfig } }
export function browserConfig(): PublicConfig {
  const runtime = typeof window === "undefined" ? undefined : window.__CAR_SCRAP_CONFIG__;
  return {
    supabaseUrl: runtime?.supabaseUrl || import.meta.env['VITE_SUPABASE_URL'] || "",
    supabaseKey: runtime?.supabaseKey || import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'] || "",
    cartoKey: runtime?.cartoKey || import.meta.env['VITE_CARTO_API_KEY'] || "",
  };
}
export function publicConfigScript(config: PublicConfig): string {
  return `window.__CAR_SCRAP_CONFIG__=${JSON.stringify(config).replace(/</g, "\\u003c")};`;
}