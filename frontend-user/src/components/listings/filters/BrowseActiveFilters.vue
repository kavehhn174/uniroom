<script setup lang="ts">
import { computed } from 'vue'
import Chip from 'primevue/chip'
import type { ListingFilters } from '@/types/listing'
import { getActiveFilterChips } from '@/utils/listing-filters-query'

const props = defineProps<{
  filters: ListingFilters
  onRemove: (patch: Partial<ListingFilters>) => void
  onClearAll: () => void
}>()

const chips = computed(() => getActiveFilterChips(props.filters))
</script>

<template>
  <div v-if="chips.length" class="ur-active-filters">
    <span class="ur-active-filters__label">Active filters</span>
    <div class="ur-active-filters__chips">
      <Chip
        v-for="chip in chips"
        :key="chip.id"
        :label="chip.label"
        removable
        class="ur-active-filters__chip"
        @remove="onRemove(chip.patch)"
      />
      <button type="button" class="ur-active-filters__clear" @click="onClearAll">Clear all</button>
    </div>
  </div>
</template>
