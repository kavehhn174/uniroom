export type ListingPropertyType = 'room' | 'house'
export type BillingType = 'inclusive' | 'excluded'
export type ListingStatus = 'draft' | 'live' | 'paused' | 'expired' | 'pending_review'

export interface ListingContact {
  phone?: string
  email?: string
  whatsapp?: string
  telegram?: string
  sms?: string
  other?: string
}

export interface ListingListItem {
  id: string
  slug?: string
  propertyType: ListingPropertyType
  rentPrice: number
  billingType: BillingType
  approximateBills?: number
  hasResidenza: boolean
  hasPrivateBathroom: boolean
  city: string
  neighborhood: string
  area?: string
  totalPeople?: number
  peopleInRoom?: number
  availabilityDate: string
  hasAgencyFee: boolean
  depositAmount?: number
  thumbnailUrl?: string
  isSaved?: boolean
  status?: ListingStatus
  expiresAt?: string
  createdAt: string
  ownerDisplayName?: string
}

export interface ListingDetail extends ListingListItem {
  description: string
  exactLocation?: string
  photos: string[]
  contact: ListingContact
  ownerId: string
  ownerDisplayName?: string
}

export interface ListingFacetBucket {
  value: string | number | boolean
  count: number
}

export interface ListingRangeBounds {
  min: number
  max: number
  filteredMin?: number
  filteredMax?: number
}

export interface ListingFacets {
  types: ListingFacetBucket[]
  isAllInclusive: ListingFacetBucket[]
  hasResidenza: ListingFacetBucket[]
  hasPrivateBathroom: ListingFacetBucket[]
  hasAgencyFee: ListingFacetBucket[]
  withDeposit: ListingFacetBucket[]
  cities: ListingFacetBucket[]
  neighborhoods: ListingFacetBucket[]
  peopleInRoom: ListingFacetBucket[]
  totalPeopleInHouse: ListingFacetBucket[]
  bounds: {
    rentPrice: ListingRangeBounds
    area: ListingRangeBounds
    approximateBillsCost: ListingRangeBounds
    depositAmount: ListingRangeBounds
  }
}

/** Query params aligned with backend GET /listings */
export interface ListingFilters {
  type?: ListingPropertyType
  minPrice?: number
  maxPrice?: number
  minArea?: number
  maxArea?: number
  minApproximateBillsCost?: number
  maxApproximateBillsCost?: number
  minDeposit?: number
  maxDeposit?: number
  isAllInclusive?: boolean
  hasResidenza?: boolean
  hasPrivateBathroom?: boolean
  hasAgencyFee?: boolean
  hasDeposit?: boolean
  city?: string
  neighborhood?: string
  availableFrom?: string
  availableTo?: string
  minPeopleInRoom?: number
  maxPeopleInRoom?: number
  minTotalPeopleInHouse?: number
  maxTotalPeopleInHouse?: number
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  includeFacets?: boolean
}

export interface ListingFormPayload {
  propertyType: ListingPropertyType
  area?: number
  rentPrice: number
  isAllInclusive: boolean
  approximateBillsCost?: number
  hasResidenza: boolean
  hasPrivateBathroom: boolean
  city: string
  neighborhood: string
  street?: string
  totalPeopleInHouse: number
  peopleInRoom: number
  availabilityDate: string
  hasAgencyFee: boolean
  depositAmount?: number
  description: string
  contactDetails: ListingContact
}
