import type { ListingDetail, ListingListItem, ListingStatus } from '@/types/listing'

function mapStatus(raw: unknown): ListingStatus | undefined {
  const s = String(raw ?? '')
  if (s === 'active') return 'live'
  if (['draft', 'live', 'paused', 'expired', 'pending_review'].includes(s)) {
    return s as ListingStatus
  }
  if (s === 'deleted') return 'expired'
  return undefined
}

function mapBillingType(
  raw: Record<string, unknown>,
): ListingListItem['billingType'] {
  if (raw.billingType) return raw.billingType as ListingListItem['billingType']
  if (raw.isAllInclusive === true) return 'inclusive'
  return 'excluded'
}

/** Normalize backend listing document into frontend models */
export function mapListingListItem(raw: Record<string, unknown>): ListingListItem {
  const id = String(raw._id ?? raw.id ?? '')
  const owner = raw.owner as Record<string, unknown> | undefined

  return {
    id,
    slug: raw.slug as string | undefined,
    propertyType: ((raw.type ?? raw.propertyType) as ListingListItem['propertyType']) || 'room',
    rentPrice: Number(raw.rentPrice ?? 0),
    billingType: mapBillingType(raw),
    approximateBills:
      raw.approximateBillsCost != null
        ? Number(raw.approximateBillsCost)
        : raw.approximateBills != null
          ? Number(raw.approximateBills)
          : undefined,
    hasResidenza: Boolean(raw.hasResidenza),
    hasPrivateBathroom: Boolean(raw.hasPrivateBathroom),
    city: String(raw.city ?? 'Bologna'),
    neighborhood: String(raw.neighborhood ?? ''),
    area: raw.area != null ? String(raw.area) : undefined,
    totalPeople: Number(raw.totalPeopleInHouse ?? raw.totalPeople ?? 0) || undefined,
    peopleInRoom: Number(raw.peopleInRoom ?? 0) || undefined,
    availabilityDate: String(raw.availabilityDate ?? ''),
    hasAgencyFee: Boolean(raw.hasAgencyFee),
    depositAmount: raw.depositAmount != null ? Number(raw.depositAmount) : undefined,
    thumbnailUrl: (raw.thumbnailUrl ?? raw.thumbnail_url) as string | undefined,
    isSaved: Boolean(raw.isSaved ?? raw.is_saved),
    status: mapStatus(raw.status),
    expiresAt: raw.expiresAt ? String(raw.expiresAt) : undefined,
    createdAt: String(raw.createdAt ?? ''),
    ownerDisplayName: owner?.displayName as string | undefined,
  }
}

export function mapListingDetail(raw: Record<string, unknown>): ListingDetail {
  const base = mapListingListItem(raw)
  const contactDetails = (raw.contactDetails ?? raw.contact) as Record<string, string> | undefined
  const owner = raw.owner as Record<string, unknown> | undefined
  const ownerId = String(owner?._id ?? owner?.id ?? raw.ownerId ?? raw.owner_id ?? '')

  return {
    ...base,
    description: String(raw.description ?? ''),
    exactLocation: String(raw.street ?? raw.exactLocation ?? raw.exact_location ?? ''),
    photos: Array.isArray(raw.images)
      ? (raw.images as { url?: string }[]).map((i) => i.url).filter(Boolean) as string[]
      : Array.isArray(raw.photos)
        ? (raw.photos as string[])
        : [],
    contact: {
      phone: contactDetails?.phone,
      email: contactDetails?.email,
      whatsapp: contactDetails?.whatsapp,
      telegram: contactDetails?.telegram,
      sms: contactDetails?.sms,
      other: contactDetails?.other,
    },
    ownerId,
    ownerDisplayName: (owner?.displayName as string) ?? base.ownerDisplayName,
  }
}
