import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'
import { useListingsBrowseStore } from '@/app/store/listings-browse'
import type { ListingFilters } from '@/types/listing'
import {
  DEFAULT_BROWSE_FILTERS,
  filtersToQuery,
  queryToFilters,
} from '@/utils/listing-filters-query'

export function useBrowseListingFilters() {
  const route = useRoute()
  const router = useRouter()
  const store = useListingsBrowseStore()
  const skipRouteSync = ref(false)

  async function syncToRouteAndFetch(override?: Partial<ListingFilters>) {
    if (override) {
      store.filters = { ...store.filters, ...override }
    }
    skipRouteSync.value = true
    await store.fetchList()
    await router.replace({ query: filtersToQuery(store.filters) })
    skipRouteSync.value = false
  }

  const debouncedNeighborhood = useDebounceFn((neighborhood: string | undefined) => {
    syncToRouteAndFetch({ neighborhood: neighborhood || undefined, page: 1 })
  }, 400)

  function patchFilters(patch: Partial<ListingFilters>) {
    if ('neighborhood' in patch) {
      store.filters = { ...store.filters, ...patch }
      debouncedNeighborhood(patch.neighborhood)
      return
    }
    syncToRouteAndFetch({ ...patch, page: patch.page ?? 1 })
  }

  function resetAll() {
    store.resetFilters()
    syncToRouteAndFetch()
  }

  onMounted(() => {
    const fromRoute = queryToFilters(route.query)
    const hasQuery = Object.keys(filtersToQuery(fromRoute)).length > 0
    if (hasQuery) {
      store.filters = { ...DEFAULT_BROWSE_FILTERS, ...fromRoute }
    }
    store.fetchList()
  })

  watch(
    () => route.query,
    () => {
      if (skipRouteSync.value) return
      const fromRoute = queryToFilters(route.query)
      store.filters = { ...DEFAULT_BROWSE_FILTERS, ...fromRoute }
      store.fetchList()
    },
  )

  return { patchFilters, resetAll, syncToRouteAndFetch }
}
