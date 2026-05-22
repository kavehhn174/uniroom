import { defineStore } from 'pinia'
import { ref } from 'vue'
import { savedApi } from '@/services/api'
import { unwrapApiData } from '@/services/api/unwrap'
import { mapListingListItem } from '@/services/mappers/listing.mapper'
import type { SavedListingItem } from '@/types/saved'

function mapSavedItem(raw: Record<string, unknown>): SavedListingItem {
  const listing = raw.listing as Record<string, unknown>
  return {
    id: String(raw._id ?? raw.id ?? ''),
    listingId: String(listing?._id ?? listing?.id ?? raw.listing ?? ''),
    folderId: raw.folder ? String((raw.folder as { _id?: string })._id ?? raw.folder) : undefined,
    savedAt: String(raw.createdAt ?? raw.savedAt ?? ''),
    listing: mapListingListItem(listing ?? {}),
  }
}

export const useSavedStore = defineStore('saved', () => {
  const items = ref<SavedListingItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchSaved() {
    loading.value = true
    error.value = null
    try {
      const res = await savedApi.list()
      const raw = unwrapApiData(res)
      const list = Array.isArray(raw) ? raw : []
      items.value = list.map((row) => mapSavedItem(row as Record<string, unknown>))
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load saved listings'
      items.value = []
    } finally {
      loading.value = false
    }
  }

  async function toggleSave(listingId: string) {
    const existing = items.value.find((s) => s.listingId === listingId)
    if (existing) {
      await savedApi.unsave(listingId)
      items.value = items.value.filter((s) => s.listingId !== listingId)
      return false
    }
    await savedApi.save(listingId)
    await fetchSaved()
    return true
  }

  function isSaved(listingId: string) {
    return items.value.some((s) => s.listingId === listingId)
  }

  return { items, loading, error, fetchSaved, toggleSave, isSaved }
})
