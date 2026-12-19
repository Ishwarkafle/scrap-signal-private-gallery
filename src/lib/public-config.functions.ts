import { createServerFn } from "@tanstack/react-start";
// Only browser-safe configuration crosses this boundary, never privileged keys.
export const getPublicConfig = createServerFn({ method: "GET" }).handler(async () => ({
  supabaseUrl: process.env['CAR_SCRAP_SUPABASE_URL'] || process.env['SUPABASE_URL'] || "",
  supabaseKey: process.env['CAR_SCRAP_SUPABASE_PUBLISHABLE_KEY'] || process.env['SUPABASE_PUBLISHABLE_KEY'] || "",
  cartoKey: process.env['CAR_SCRAP_CARTO_API_KEY'] || process.env['VITE_CARTO_API_KEY'] || "",
}));