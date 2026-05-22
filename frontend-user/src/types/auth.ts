export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  displayName: string
}

export interface VerifyEmailPayload {
  email: string
  code: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  email: string
  code: string
  password: string
}

export interface AuthUser {
  id: string
  email: string
  emailVerified: boolean
  displayName?: string
  role?: 'admin' | 'user'
  tier: 'free' | 'premium'
}
