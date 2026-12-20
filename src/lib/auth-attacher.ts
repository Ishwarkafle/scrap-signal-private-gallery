import { createMiddleware } from '@tanstack/react-start'
import { supabase } from './supabase'
import { browserConfig } from './public-config'

export async function supabaseAuthHeaders(): Promise<Record<string, string>> {
  // The public configuration RPC also runs through this middleware. It must
  // bootstrap without a Supabase client, including during server rendering.
  const config = browserConfig()
  if (!config.supabaseUrl || !config.supabaseKey) return {}
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// Must be registered as a global `functionMiddleware` in `src/start.ts`; otherwise
// the browser never attaches the bearer token to serverFn RPCs.
export const attachSupabaseAuth = createMiddleware({ type: 'function' }).client(
  async ({ next }) => {
    return next({
      headers: await supabaseAuthHeaders(),
    })
  },
)
