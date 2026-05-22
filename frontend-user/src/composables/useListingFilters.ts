import { reactive, watch } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import type { ListingFilters } from '@/types/listing'

export function useListingFilters(onChange: (filters: ListingFilters) => void, debounceMs = 350) {
  const filters = reactive<ListingFilters>({
    page: 1,
    limit: 12,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  })

  const emit = useDebounceFn(() => onChange({ ...filters }), debounceMs)

  watch(
    filters,
    () => {
      filters.page = 1
      emit()
    },
    { deep: true },
  )

  function setSort(sortBy: string, sortOrder: 'asc' | 'desc' = 'desc') {
    filters.sortBy = sortBy
    filters.sortOrder = sortOrder
  }

  function reset() {
    Object.assign(filters, {
      page: 1,
      limit: 12,
      sortBy: 'createdAt',
      sortOrder: 'desc' as const,
    })
    onChange({ ...filters })
  }

  return { filters, setSort, reset }
}
