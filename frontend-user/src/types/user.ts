import type { AuthUser } from '@/types/auth'

export interface UserProfile extends AuthUser {
  bio?: string
  avatarUrl?: string
  phone?: string
  phoneVisible?: boolean
  liveListingsCount?: number
  listingsQuotaRemaining?: number
}

export interface UpdateProfilePayload {
  displayName?: string
  bio?: string
  phoneNumber?: string
  sharePhoneNumber?: boolean
}

export interface UpdateAccountPayload {
  email?: string
  password?: string
}
