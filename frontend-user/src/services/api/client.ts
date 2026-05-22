import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { AUTH_STORAGE_KEYS } from '@/constants/auth'
import { getStorageItem, setStorageItem, removeStorageItem } from '@/utils/storage'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

let refreshPromise: Promise<string | null> | null = null

export const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 30_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getStorageItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error)
    }

    original._retry = true
    const newToken = await refreshAccessToken()
    if (!newToken) {
      clearTokens()
      return Promise.reject(error)
    }

    original.headers.Authorization = `Bearer ${newToken}`
    return apiClient(original)
  },
)

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = doRefresh().finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

async function doRefresh(): Promise<string | null> {
  const refreshToken = getStorageItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN)
  if (!refreshToken) return null

  try {
    const { data } = await axios.post<{ accessToken: string; refreshToken?: string }>(
      `${baseURL}/auth/refresh`,
      { refreshToken },
    )
    setStorageItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, data.accessToken)
    if (data.refreshToken) {
      setStorageItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken)
    }
    return data.accessToken
  } catch {
    return null
  }
}

export function setTokens(accessToken: string, refreshToken: string) {
  setStorageItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, accessToken)
  setStorageItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
}

export function clearTokens() {
  removeStorageItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN)
  removeStorageItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN)
}
