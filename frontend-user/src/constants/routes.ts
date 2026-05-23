export const ROUTE_NAMES = {
  HOME: 'home',
  BROWSE: 'browse',
  LISTING_DETAIL: 'listing-detail',
  USER_PUBLIC: 'user-public',
  LOGIN: 'login',
  REGISTER: 'register',
  VERIFY_EMAIL: 'verify-email',
  FORGOT_PASSWORD: 'forgot-password',
  RESET_PASSWORD: 'reset-password',
  DASHBOARD: 'dashboard',
  MY_LISTINGS: 'my-listings',
  CREATE_LISTING: 'create-listing',
  EDIT_LISTING: 'edit-listing',
  SAVED: 'saved',
  FOLDERS: 'folders',
  PROFILE_SETTINGS: 'profile-settings',
  ACCOUNT_SETTINGS: 'account-settings',
  TERMS: 'terms',
  PRIVACY: 'privacy',
} as const

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES]
