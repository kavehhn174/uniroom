import type { AuthUser } from '@/types/auth'

export function mapAuthUser(raw: Record<string, unknown>): AuthUser {
  const id = String(raw._id ?? raw.id ?? '')
  return {
    id,
    email: String(raw.email ?? ''),
    emailVerified: Boolean(raw.isEmailVerified ?? raw.emailVerified),
    displayName: (raw.displayName as string) || undefined,
    role: (raw.role as AuthUser['role']) ?? 'user',
    tier: (raw.tier as AuthUser['tier']) ?? 'free',
  }
}

export interface BackendAuthTokens {
  access: string
  refresh: string
}

export function mapAuthTokens(raw: { access?: string; refresh?: string }): {
  accessToken: string
  refreshToken: string
} {
  return {
    accessToken: String(raw.access ?? ''),
    refreshToken: String(raw.refresh ?? ''),
  }
}
