import type { RouteRecordRaw } from 'vue-router'
import { ROUTE_NAMES } from '@/constants/routes'

export const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      {
        path: '',
        name: ROUTE_NAMES.HOME,
        component: () => import('@/modules/home/pages/HomePage.vue'),
        meta: { title: 'UniRoom — Student housing in Bologna' },
      },
      {
        path: 'browse',
        name: ROUTE_NAMES.BROWSE,
        component: () => import('@/modules/listings/pages/BrowseListingsPage.vue'),
        meta: { title: 'Browse listings' },
      },
      {
        path: 'listings/:id',
        name: ROUTE_NAMES.LISTING_DETAIL,
        component: () => import('@/modules/listings/pages/ListingDetailPage.vue'),
        meta: { title: 'Listing details' },
      },
      {
        path: 'users/:id',
        name: ROUTE_NAMES.USER_PUBLIC,
        component: () => import('@/modules/settings/pages/PublicProfilePage.vue'),
        meta: { title: 'User profile' },
      },
      {
        path: 'terms',
        name: ROUTE_NAMES.TERMS,
        component: () => import('@/modules/legal/pages/TermsPage.vue'),
        meta: { title: 'Terms and Conditions' },
      },
      {
        path: 'privacy',
        name: ROUTE_NAMES.PRIVACY,
        component: () => import('@/modules/legal/pages/PrivacyPage.vue'),
        meta: { title: 'Privacy Policy' },
      },
    ],
  },
]
