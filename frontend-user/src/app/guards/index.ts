import type { Router } from 'vue-router'
import { useAuthStore } from '@/app/store/auth'
import { ROUTE_NAMES } from '@/constants/routes'

export function setupGuards(router: Router) {
  router.beforeEach(async (to) => {
    const auth = useAuthStore()

    if (!auth.initialized) {
      await auth.hydrate()
    }

    const requiresAuth = to.meta.requiresAuth === true
    const requiresGuest = to.meta.requiresGuest === true
    const requiresVerified = to.meta.requiresVerified === true

    if (requiresGuest && auth.isAuthenticated) {
      return { name: ROUTE_NAMES.DASHBOARD }
    }

    if (requiresAuth && !auth.isAuthenticated) {
      return {
        name: ROUTE_NAMES.LOGIN,
        query: { redirect: to.fullPath },
      }
    }

    if (requiresVerified && auth.isAuthenticated && !auth.isVerified) {
      return {
        name: ROUTE_NAMES.VERIFY_EMAIL,
        query: { email: auth.user?.email },
      }
    }

    return true
  })
}
