import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ config: vi.fn(), getSession: vi.fn() }))
vi.mock('../lib/public-config', () => ({ browserConfig: mocks.config }))
vi.mock('../lib/supabase', () => ({ supabase: { auth: { getSession: mocks.getSession } } }))

import { supabaseAuthHeaders } from '../lib/auth-attacher'

describe('configuration bootstrap and session attachment', () => {
  beforeEach(() => vi.resetAllMocks())

  it('allows public configuration to load before a client can be created', async () => {
    mocks.config.mockReturnValue({ supabaseUrl: '', supabaseKey: '', cartoKey: '' })
    expect(await supabaseAuthHeaders()).toEqual({})
    expect(mocks.getSession).not.toHaveBeenCalled()
  })

  it('preserves bearer attachment after configuration is available', async () => {
    mocks.config.mockReturnValue({ supabaseUrl: 'https://example.supabase.co', supabaseKey: 'public-test-key', cartoKey: '' })
    mocks.getSession.mockResolvedValue({ data: { session: { access_token: 'test-session' } } })
    expect(await supabaseAuthHeaders()).toEqual({ Authorization: 'Bearer test-session' })
  })

  it('sends no authorization for a signed-out visitor', async () => {
    mocks.config.mockReturnValue({ supabaseUrl: 'https://example.supabase.co', supabaseKey: 'public-test-key', cartoKey: '' })
    mocks.getSession.mockResolvedValue({ data: { session: null } })
    expect(await supabaseAuthHeaders()).toEqual({})
  })
})