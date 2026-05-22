import { mapAuthUser } from './auth.mapper'
import type { UserProfile } from '@/types/user'

export function mapUserProfile(raw: Record<string, unknown>): UserProfile {
  const auth = mapAuthUser(raw)
  return {
    ...auth,
    bio: raw.bio as string | undefined,
    avatarUrl: (raw.avatarUrl ?? raw.avatar_url) as string | undefined,
    phone: (raw.phoneNumber ?? raw.phone) as string | undefined,
    phoneVisible: Boolean(raw.sharePhoneNumber ?? raw.phone_visible),
    liveListingsCount: Number(raw.liveListingsCount ?? raw.live_listings_count ?? 0),
    listingsQuotaRemaining: Number(raw.listingsQuotaRemaining ?? 3),
  }
}
