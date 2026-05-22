import { apiClient } from '../client'
import { unwrapApiData } from '../unwrap'
import type { BackendResponse } from '@/types/api'
import type {
  AuthUser,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  VerifyEmailPayload,
} from '@/types/auth'
import { mapAuthUser, mapAuthTokens } from '@/services/mappers/auth.mapper'

interface LoginResult {
  user: AuthUser
  accessToken: string
  refreshToken: string
}

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResult> {
    const res = await apiClient.post<
      BackendResponse<{
        user: Record<string, unknown>
        tokens: { access: string; refresh: string }
      }>
    >('/auth/login', payload)
    const body = unwrapApiData(res)
    const tokens = mapAuthTokens(body.tokens)
    return {
      user: mapAuthUser(body.user),
      ...tokens,
    }
  },

  async register(payload: RegisterPayload) {
    const res = await apiClient.post<BackendResponse<Record<string, unknown>>>(
      '/auth/register',
      payload,
    )
    const body = unwrapApiData(res)
    const devOtp = typeof body.devOtp === 'string' ? body.devOtp : undefined
    return { user: mapAuthUser(body), devOtp }
  },

  async verifyEmail(payload: VerifyEmailPayload) {
    const res = await apiClient.post<BackendResponse<Record<string, unknown>>>(
      '/auth/verify-email',
      payload,
    )
    return mapAuthUser(unwrapApiData(res))
  },

  async resendOtp(email: string) {
    const res = await apiClient.post<BackendResponse<{ email: string; devOtp?: string }>>(
      '/auth/resend-otp',
      { email },
    )
    return unwrapApiData(res)
  },

  async requestPasswordReset(payload: ForgotPasswordPayload) {
    const res = await apiClient.post<BackendResponse<{ email: string; devOtp?: string }>>(
      '/auth/forgot-password',
      payload,
    )
    return unwrapApiData(res)
  },

  async resendPasswordResetOtp(email: string) {
    const res = await apiClient.post<BackendResponse<{ email: string; devOtp?: string }>>(
      '/auth/resend-password-reset',
      { email },
    )
    return unwrapApiData(res)
  },

  async resetPassword(payload: ResetPasswordPayload) {
    const res = await apiClient.post<BackendResponse<{ email: string }>>(
      '/auth/reset-password',
      payload,
    )
    return unwrapApiData(res)
  },

  logout() {
    return apiClient.post('/auth/logout')
  },

  async me() {
    const res = await apiClient.get<BackendResponse<Record<string, unknown>>>('/users/get-self')
    return mapAuthUser(unwrapApiData(res))
  },
}
