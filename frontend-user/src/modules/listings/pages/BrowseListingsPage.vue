<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import Paginator from 'primevue/paginator'
import Select from 'primevue/select'
import AppPage from '@/components/common/AppPage.vue'
import ListingCard from '@/components/listings/ListingCard.vue'
import ListingCardSkeleton from '@/components/listings/ListingCardSkeleton.vue'
import ListingFiltersPanel from '@/components/listings/filters/ListingFiltersPanel.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useListingsBrowseStore } from '@/app/store/listings-browse'
import { useBrowseListingFilters } from '@/composables/useBrowseListingFilters'
import BrowseActiveFilters from '@/components/listings/filters/BrowseActiveFilters.vue'
import { hasActiveFilters } from '@/utils/listing-filters-query'
import type { ListingFilters } from '@/types/listing'

const store = useListingsBrowseStore()
const { items, meta, loading, refreshing, error, filters } = storeToRefs(store)
const { patchFilters, resetAll } = useBrowseListingFilters()

const sortOptions = [
  { label: 'Newest first', sortBy: 'createdAt', sortOrder: 'desc' as const },
  { label: 'Price: low to high', sortBy: 'rentPrice', sortOrder: 'asc' as const },
  { label: 'Price: high to low', sortBy: 'rentPrice', sortOrder: 'desc' as const },
  { label: 'Available soonest', sortBy: 'availabilityDate', sortOrder: 'asc' as const },
  { label: 'Largest area', sortBy: 'area', sortOrder: 'desc' as const },
]

const selectedSort = computed(
  () =>
    sortOptions.find((o) => o.sortBy === filters.value.sortBy && o.sortOrder === filters.value.sortOrder) ??
    sortOptions[0],
)

const resultsLabel = computed(() => {
  if (!meta.value?.total && meta.value?.total !== 0) return ''
  const n = meta.value.total
  return `${n} listing${n === 1 ? '' : 's'}`
})

const showInitialSkeleton = computed(() => loading.value && !items.value.length)
const showOverlaySkeleton = computed(() => refreshing.value && items.value.length > 0)
const showEmpty = computed(
  () => !loading.value && !refreshing.value && !error.value && !items.value.length,
)

function onSortChange(option: (typeof sortOptions)[0] | null) {
  if (!option) return
  patchFilters({ sortBy: option.sortBy, sortOrder: option.sortOrder, page: 1 })
}

function onPage(event: { page: number; rows: number }) {
  patchFilters({ page: event.page + 1, limit: event.rows })
}

function onRemoveFilter(patch: Partial<ListingFilters>) {
  patchFilters({ ...patch, page: 1 })
}
</script>

<template>
  <AppPage title="Browse listings" description="Rooms and houses for students in Bologna.">
    <div id="browse-top" class="ur-browse-layout">
      <ListingFiltersPanel :on-patch="patchFilters" :on-reset="resetAll" />

      <div class="ur-browse-results ur-stack-lg">
        <div class="ur-browse-toolbar-block">
          <div class="ur-browse-toolbar">
            <span v-if="resultsLabel" class="ur-browse-toolbar__meta">{{ resultsLabel }}</span>
            <Select
              :model-value="selectedSort"
              :options="sortOptions"
              option-label="label"
              placeholder="Sort"
              size="small"
              class="ur-browse-sort"
              @update:model-value="onSortChange"
            />
          </div>
          <BrowseActiveFilters
            :filters="filters"
            :on-remove="onRemoveFilter"
            :on-clear-all="resetAll"
          />
        </div>

        <ErrorState v-if="error" :message="error" @retry="store.fetchList()" />

        <div
          v-else-if="showInitialSkeleton"
          class="ur-grid-listings"
          aria-busy="true"
          aria-label="Loading listings"
        >
          <ListingCardSkeleton v-for="n in 6" :key="n" />
        </div>

        <EmptyState
          v-else-if="showEmpty"
          title="No listings match your filters"
          :description="
            hasActiveFilters(filters)
              ? 'Try clearing filters or widening your price range.'
              : 'Check back soon or post the first listing.'
          "
        >
          <button
            v-if="hasActiveFilters(filters)"
            type="button"
            class="p-button p-component p-button-secondary mt-3"
            @click="resetAll"
          >
            Clear filters
          </button>
        </EmptyState>

        <div
          v-else
          class="ur-grid-listings-wrap"
          :class="{ 'ur-grid-listings-wrap--refreshing': showOverlaySkeleton }"
        >
          <div v-if="showOverlaySkeleton" class="ur-grid-listings-skeleton-overlay" aria-hidden="true">
            <ListingCardSkeleton v-for="n in 6" :key="`sk-${n}`" />
          </div>

          <TransitionGroup name="listing-card" tag="div" class="ur-grid-listings">
            <ListingCard v-for="listing in items" :key="listing.id" :listing="listing" />
          </TransitionGroup>
        </div>

        <Paginator
          v-if="meta && meta.total && meta.total > (meta.perPage ?? 12)"
          :rows="meta.perPage ?? 12"
          :total-records="meta.total"
          :first="((meta.page ?? 1) - 1) * (meta.perPage ?? 12)"
          @page="onPage"
        />
      </div>
    </div>
  </AppPage>
</template>
