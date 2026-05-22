import { createRouter, createWebHistory } from 'vue-router'
import { publicRoutes } from './routes/public.routes'
import { authRoutes } from './routes/auth.routes'
import { appRoutes } from './routes/app.routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...publicRoutes,
    ...authRoutes,
    ...appRoutes,
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'Page not found' },
    },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    // Query-only updates (filters, sort, page) — scroll to document top, not mid-page results
    if (from.name && to.name === from.name && to.path === from.path) {
      return { top: 0, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  const title = (to.meta.title as string) ?? 'UniRoom'
  document.title = title.includes('UniRoom') ? title : `${title} · UniRoom`
})

export default router
