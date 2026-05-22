import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { listingsApi } from '@/services/api'
import { unwrapApiData } from '@/services/api/unwrap'
import { mapListingListItem } from '@/services/mappers/listing.mapper'
import { LIMITS } from '@/constants/limits'
import type { ListingListItem } from '@/types/listing'

export const useListingsMineStore = defineStore('listingsMine', () => {
  const items = ref<ListingListItem[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const liveCount = computed(
    () => items.value.filter((l) => l.status === 'live').length,
  )
  const canCreateMore = computed(() => liveCount.value < LIMITS.MAX_LIVE_LISTINGS)

  async function fetchMine() {
    loading.value = true
    error.value = null
    try {
      const res = await listingsApi.mine()
      const raw = unwrapApiData(res)
      const list = Array.isArray(raw) ? raw : []
      items.value = list.map((row) => mapListingListItem(row as Record<string, unknown>))
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load your listings'
      items.value = []
    } finally {
      loading.value = false
    }
  }

  return { items, loading, error, liveCount, canCreateMore, fetchMine }
})
