import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userApi } from '@/services/api'
import { mapUserProfile } from '@/services/mappers/user.mapper'
import type { UpdateAccountPayload, UpdateProfilePayload, UserProfile } from '@/types/user'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchProfile() {
    loading.value = true
    error.value = null
    try {
      const { data } = await userApi.getProfile()
      profile.value = mapUserProfile(data.data as unknown as Record<string, unknown>)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load profile'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateProfile(payload: UpdateProfilePayload) {
    const { data } = await userApi.updateProfile(payload)
    profile.value = mapUserProfile(data.data as unknown as Record<string, unknown>)
    return profile.value
  }

  async function updateAccount(payload: UpdateAccountPayload) {
    const { data } = await userApi.updateAccount(payload)
    profile.value = mapUserProfile(data.data as unknown as Record<string, unknown>)
    return profile.value
  }

  return { profile, loading, error, fetchProfile, updateProfile, updateAccount }
})
