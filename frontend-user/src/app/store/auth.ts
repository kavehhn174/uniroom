import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi, setTokens, clearTokens } from '@/services/api'
import { AUTH_STORAGE_KEYS } from '@/constants/auth'
import { getStorageItem } from '@/utils/storage'
import type { AuthUser, LoginPayload, RegisterPayload } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const initialized = ref(false)
  const loading = ref(false)

  const hasToken = () => Boolean(getStorageItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN))
  const isAuthenticated = computed(() => hasToken() && Boolean(user.value))
  const isVerified = computed(() => Boolean(user.value?.emailVerified))

  async function hydrate() {
    if (!hasToken()) {
      user.value = null
      initialized.value = true
      return
    }
    try {
      user.value = await authApi.me()
    } catch {
      clearTokens()
      user.value = null
    } finally {
      initialized.value = true
    }
  }

  async function login(payload: LoginPayload) {
    loading.value = true
    try {
      const result = await authApi.login(payload)
      setTokens(result.accessToken, result.refreshToken)
      user.value = result.user
      return result.user
    } finally {
      loading.value = false
    }
  }

  async function register(payload: RegisterPayload) {
    loading.value = true
    try {
      return await authApi.register(payload)
    } finally {
      loading.value = false
    }
  }

  async function verifyEmail(email: string, code: string) {
    loading.value = true
    try {
      return await authApi.verifyEmail({ email, code })
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      if (hasToken()) await authApi.logout()
    } catch {
      /* token may already be invalid */
    } finally {
      clearTokens()
      user.value = null
    }
  }

  function setUser(next: AuthUser | null) {
    user.value = next
  }

  return {
    user,
    initialized,
    loading,
    isAuthenticated,
    isVerified,
    hydrate,
    login,
    register,
    verifyEmail,
    logout,
    setUser,
  }
})
