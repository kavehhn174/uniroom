const envFlag = (key: string) => import.meta.env[key] === 'true'

export const FEATURES = {
  googleOAuth: envFlag('VITE_FEATURE_GOOGLE_OAUTH'),
  chat: envFlag('VITE_FEATURE_CHAT'),
  premiumTier: envFlag('VITE_FEATURE_PREMIUM_TIER'),
  analytics: envFlag('VITE_FEATURE_ANALYTICS'),
} as const
