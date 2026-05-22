import type { RouteRecordRaw } from 'vue-router'
import { ROUTE_NAMES } from '@/constants/routes'

export const authRoutes: RouteRecordRaw[] = [
  {
    path: '/auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        name: ROUTE_NAMES.LOGIN,
        component: () => import('@/modules/auth/pages/LoginPage.vue'),
        meta: { title: 'Log in', requiresGuest: true, transition: 'auth' },
      },
      {
        path: 'register',
        name: ROUTE_NAMES.REGISTER,
        component: () => import('@/modules/auth/pages/RegisterPage.vue'),
        meta: { title: 'Create account', requiresGuest: true, transition: 'auth' },
      },
      {
        path: 'verify-email',
        name: ROUTE_NAMES.VERIFY_EMAIL,
        component: () => import('@/modules/auth/pages/VerifyEmailPage.vue'),
        meta: { title: 'Verify email', transition: 'auth' },
      },
      {
        path: 'forgot-password',
        name: ROUTE_NAMES.FORGOT_PASSWORD,
        component: () => import('@/modules/auth/pages/ForgotPasswordPage.vue'),
        meta: { title: 'Forgot password', requiresGuest: true, transition: 'auth' },
      },
      {
        path: 'reset-password',
        name: ROUTE_NAMES.RESET_PASSWORD,
        component: () => import('@/modules/auth/pages/ResetPasswordPage.vue'),
        meta: { title: 'Reset password', requiresGuest: true, transition: 'auth' },
      },
    ],
  },
]
