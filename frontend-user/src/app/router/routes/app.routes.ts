import type { RouteRecordRaw } from 'vue-router'
import { ROUTE_NAMES } from '@/constants/routes'

export const appRoutes: RouteRecordRaw[] = [
  {
    path: '/app',
    component: () => import('@/layouts/AppLayout.vue'),
    meta: { requiresAuth: true, requiresVerified: true },
    children: [
      {
        path: '',
        name: ROUTE_NAMES.DASHBOARD,
        component: () => import('@/modules/dashboard/pages/DashboardPage.vue'),
        meta: { title: 'Dashboard' },
      },
      {
        path: 'my-listings',
        name: ROUTE_NAMES.MY_LISTINGS,
        component: () => import('@/modules/listings/pages/MyListingsPage.vue'),
        meta: { title: 'My listings' },
      },
      {
        path: 'listings/new',
        name: ROUTE_NAMES.CREATE_LISTING,
        component: () => import('@/modules/listings/pages/CreateListingPage.vue'),
        meta: { title: 'Post a listing' },
      },
      {
        path: 'listings/:id/edit',
        name: ROUTE_NAMES.EDIT_LISTING,
        component: () => import('@/modules/listings/pages/EditListingPage.vue'),
        meta: { title: 'Edit listing' },
      },
      {
        path: 'saved',
        name: ROUTE_NAMES.SAVED,
        component: () => import('@/modules/saved/pages/SavedListingsPage.vue'),
        meta: { title: 'Saved listings' },
      },
      {
        path: 'folders',
        name: ROUTE_NAMES.FOLDERS,
        component: () => import('@/modules/folders/pages/FoldersPage.vue'),
        meta: { title: 'Folders' },
      },
      {
        path: 'settings/profile',
        name: ROUTE_NAMES.PROFILE_SETTINGS,
        component: () => import('@/modules/settings/pages/ProfileSettingsPage.vue'),
        meta: { title: 'Profile settings' },
      },
      {
        path: 'settings/account',
        name: ROUTE_NAMES.ACCOUNT_SETTINGS,
        component: () => import('@/modules/settings/pages/AccountSettingsPage.vue'),
        meta: { title: 'Account settings' },
      },
    ],
  },
]
