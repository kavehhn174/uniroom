import { defineStore } from 'pinia'
import { ref } from 'vue'
import { listingsApi } from '@/services/api'
import { unwrapApiData } from '@/services/api/unwrap'
import { mapListingListItem } from '@/services/mappers/listing.mapper'
import type { ListingFacets, ListingFilters, ListingListItem } from '@/types/listing'
import type { ApiMeta } from '@/types/api'
import { DEFAULT_BROWSE_FILTERS } from '@/utils/listing-filters-query'

function cleanParams(filters: ListingFilters): ListingFilters {
  const params: ListingFilters = { ...DEFAULT_BROWSE_FILTERS, ...filters, includeFacets: true }
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ''),
  ) as ListingFilters
}

export const useListingsBrowseStore = defineStore('listingsBrowse', () => {
  const items = ref<ListingListItem[]>([])
  const filters = ref<ListingFilters>({ ...DEFAULT_BROWSE_FILTERS })
  const facets = ref<ListingFacets | null>(null)
  const meta = ref<ApiMeta | null>(null)
  const loading = ref(false)
  const refreshing = ref(false)
  const error = ref<string | null>(null)

  async function fetchList(override?: Partial<ListingFilters>) {
    const hadItems = items.value.length > 0
    if (override) filters.value = { ...filters.value, ...override }
    const params = cleanParams(filters.value)

    if (hadItems) refreshing.value = true
    else loading.value = true
    error.value = null

    try {
      const res = await listingsApi.list(params)
      const payload = unwrapApiData(res)
      const list = Array.isArray(payload.data) ? payload.data : []
      items.value = list.map((row) => mapListingListItem(row as Record<string, unknown>))
      meta.value = {
        page: payload.page,
        perPage: payload.limit,
        total: payload.total,
        totalPages: Math.ceil(payload.total / payload.limit) || 1,
      }
      facets.value = (payload.facets as ListingFacets | undefined) ?? facets.value
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load listings'
      if (!hadItems) items.value = []
    } finally {
      loading.value = false
      refreshing.value = false
    }
  }

  function resetFilters() {
    filters.value = { ...DEFAULT_BROWSE_FILTERS }
  }

  return {
    items,
    filters,
    facets,
    meta,
    loading,
    refreshing,
    error,
    fetchList,
    resetFilters,
  }
})
