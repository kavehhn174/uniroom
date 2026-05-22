import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/app/store/auth'

export function useAuth() {
  const auth = useAuthStore()
  const { user, isAuthenticated, isVerified, loading, initialized } = storeToRefs(auth)

  return {
    user,
    isAuthenticated,
    isVerified,
    loading,
    initialized,
    login: auth.login,
    register: auth.register,
    logout: auth.logout,
  }
}
