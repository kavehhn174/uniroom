import { apiClient } from '../client'
import type { ApiResponse } from '@/types/api'
import type { UpdateAccountPayload, UpdateProfilePayload, UserProfile } from '@/types/user'

export const userApi = {
  getProfile() {
    return apiClient.get<ApiResponse<UserProfile>>('/user/profile')
  },
  updateProfile(payload: UpdateProfilePayload) {
    return apiClient.patch<ApiResponse<UserProfile>>('/user/profile', payload)
  },
  updateAccount(payload: UpdateAccountPayload) {
    return apiClient.patch<ApiResponse<UserProfile>>('/user/account', payload)
  },
  getPublicProfile(userId: string) {
    return apiClient.get<ApiResponse<UserProfile>>(`/users/${userId}/public`)
  },
}
