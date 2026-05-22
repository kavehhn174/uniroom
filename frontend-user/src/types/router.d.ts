import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    requiresAuth?: boolean
    requiresGuest?: boolean
    requiresVerified?: boolean
    /** Page transition: `auth` | `fade` | default slide */
    transition?: 'auth' | 'fade'
  }
}
