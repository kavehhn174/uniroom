export interface SavedFolder {
  id: string
  name: string
  savedCount: number
  createdAt: string
}

export interface SavedListingItem {
  id: string
  listingId: string
  folderId?: string
  savedAt: string
  listing: import('@/types/listing').ListingListItem
}
