<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import Slider from 'primevue/slider'
import InputNumber from 'primevue/inputnumber'
import DatePicker from 'primevue/datepicker'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import { useListingsBrowseStore } from '@/app/store/listings-browse'
import { LISTING_PROPERTY_TYPES } from '@/constants/listings'
import type { ListingFilters, ListingPropertyType } from '@/types/listing'
import {
  boolToTriState,
  hasActiveFilters,
  triStateToBool,
  type TriState,
} from '@/utils/listing-filters-query'

const props = defineProps<{
  onPatch: (patch: Partial<ListingFilters>) => void
  onReset: () => void
}>()

const store = useListingsBrowseStore()
const { filters, facets } = storeToRefs(store)

const priceBounds = computed(() => ({
  min: facets.value?.bounds.rentPrice.min ?? 200,
  max: facets.value?.bounds.rentPrice.max ?? 2000,
}))

const areaBounds = computed(() => ({
  min: Math.floor(facets.value?.bounds.area.min ?? 8),
  max: Math.ceil(facets.value?.bounds.area.max ?? 120),
}))

const billsBounds = computed(() => ({
  min: facets.value?.bounds.approximateBillsCost.min ?? 0,
  max: facets.value?.bounds.approximateBillsCost.max ?? 200,
}))

const depositBounds = computed(() => ({
  min: facets.value?.bounds.depositAmount.min ?? 0,
  max: facets.value?.bounds.depositAmount.max ?? 3000,
}))

const cityOptions = computed(() => {
  const rows = facets.value?.cities ?? []
  return [
    { label: 'Any city', value: undefined as string | undefined },
    ...rows.map((row) => ({
      label: `${row.value} (${row.count})`,
      value: String(row.value),
    })),
  ]
})

const neighborhoodOptions = computed(() => {
  const rows = facets.value?.neighborhoods ?? []
  return [
    { label: 'Any area', value: undefined as string | undefined },
    ...rows.map((row) => ({
      label: `${row.value} (${row.count})`,
      value: String(row.value),
    })),
  ]
})

const peopleInRoomMax = computed(() => {
  const rows = facets.value?.peopleInRoom ?? []
  const max = rows.reduce((m, r) => Math.max(m, Number(r.value)), 1)
  return Math.max(max, 6)
})

const totalPeopleMax = computed(() => {
  const rows = facets.value?.totalPeopleInHouse ?? []
  const max = rows.reduce((m, r) => Math.max(m, Number(r.value)), 1)
  return Math.max(max, 8)
})

const triStateOptions: { label: string; value: TriState }[] = [
  { label: 'Any', value: 'any' },
  { label: 'Yes', value: 'yes' },
  { label: 'No', value: 'no' },
]

const propertyTypeModel = computed({
  get: () => filters.value.type ?? null,
  set: (value: ListingPropertyType | null) => {
    props.onPatch({ type: value ?? undefined })
  },
})

const priceRange = computed({
  get: (): [number, number] => [
    filters.value.minPrice ?? priceBounds.value.min,
    filters.value.maxPrice ?? priceBounds.value.max,
  ],
  set: ([min, max]: [number, number]) => {
    props.onPatch({
      minPrice: min <= priceBounds.value.min ? undefined : min,
      maxPrice: max >= priceBounds.value.max ? undefined : max,
    })
  },
})

const areaRange = computed({
  get: (): [number, number] => [
    filters.value.minArea ?? areaBounds.value.min,
    filters.value.maxArea ?? areaBounds.value.max,
  ],
  set: ([min, max]: [number, number]) => {
    props.onPatch({
      minArea: min <= areaBounds.value.min ? undefined : min,
      maxArea: max >= areaBounds.value.max ? undefined : max,
    })
  },
})

const billsRange = computed({
  get: (): [number, number] => [
    filters.value.minApproximateBillsCost ?? billsBounds.value.min,
    filters.value.maxApproximateBillsCost ?? billsBounds.value.max,
  ],
  set: ([min, max]: [number, number]) => {
    props.onPatch({
      minApproximateBillsCost: min <= billsBounds.value.min ? undefined : min,
      maxApproximateBillsCost: max >= billsBounds.value.max ? undefined : max,
    })
  },
})

const peopleInRoomRange = computed({
  get: (): [number, number] => [
    filters.value.minPeopleInRoom ?? 1,
    filters.value.maxPeopleInRoom ?? peopleInRoomMax.value,
  ],
  set: ([min, max]: [number, number]) => {
    props.onPatch({
      minPeopleInRoom: min <= 1 ? undefined : min,
      maxPeopleInRoom: max >= peopleInRoomMax.value ? undefined : max,
    })
  },
})

const totalPeopleRange = computed({
  get: (): [number, number] => [
    filters.value.minTotalPeopleInHouse ?? 1,
    filters.value.maxTotalPeopleInHouse ?? totalPeopleMax.value,
  ],
  set: ([min, max]: [number, number]) => {
    props.onPatch({
      minTotalPeopleInHouse: min <= 1 ? undefined : min,
      maxTotalPeopleInHouse: max >= totalPeopleMax.value ? undefined : max,
    })
  },
})

const availableFromDate = computed({
  get: () => (filters.value.availableFrom ? new Date(filters.value.availableFrom) : null),
  set: (date: Date | null) => {
    props.onPatch({ availableFrom: date ? date.toISOString() : undefined })
  },
})

const availableToDate = computed({
  get: () => (filters.value.availableTo ? new Date(filters.value.availableTo) : null),
  set: (date: Date | null) => {
    props.onPatch({ availableTo: date ? date.toISOString() : undefined })
  },
})

function patchTriState(
  key: 'isAllInclusive' | 'hasResidenza' | 'hasPrivateBathroom' | 'hasAgencyFee' | 'hasDeposit',
  state: TriState,
) {
  props.onPatch({ [key]: triStateToBool(state) })
}

function patchPriceInput(which: 'minPrice' | 'maxPrice', value: number | null) {
  props.onPatch({ [which]: value ?? undefined })
}

function patchAreaInput(which: 'minArea' | 'maxArea', value: number | null) {
  props.onPatch({ [which]: value ?? undefined })
}

const showClear = computed(() => hasActiveFilters(filters.value))
</script>

<template>
  <aside class="ur-filters-panel">
    <div class="ur-filters-panel__head">
      <h2 class="ur-filters-panel__title">Filters</h2>
      <Button
        v-if="showClear"
        label="Clear all"
        severity="secondary"
        text
        size="small"
        @click="onReset"
      />
    </div>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Property type</label>
      <SelectButton
        v-model="propertyTypeModel"
        :options="[{ label: 'Any', value: null }, ...LISTING_PROPERTY_TYPES]"
        option-label="label"
        option-value="value"
        :allow-empty="true"
        class="ur-filter-type"
      />
    </section>

    <Divider />

    <section class="ur-filter-section">
      <label class="ur-filter-label">Monthly rent (€)</label>
      <Slider v-model="priceRange" :min="priceBounds.min" :max="priceBounds.max" :step="10" range class="ur-filter-slider" />
      <div class="ur-filter-range-inputs">
        <InputNumber
          :model-value="filters.minPrice ?? priceBounds.min"
          :min="priceBounds.min"
          :max="priceBounds.max"
          suffix=" €"
          @update:model-value="patchPriceInput('minPrice', $event)"
        />
        <span class="ur-filter-range-sep">–</span>
        <InputNumber
          :model-value="filters.maxPrice ?? priceBounds.max"
          :min="priceBounds.min"
          :max="priceBounds.max"
          suffix=" €"
          @update:model-value="patchPriceInput('maxPrice', $event)"
        />
      </div>
    </section>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Area (m²)</label>
      <Slider v-model="areaRange" :min="areaBounds.min" :max="areaBounds.max" :step="1" range class="ur-filter-slider" />
      <div class="ur-filter-range-inputs">
        <InputNumber
          :model-value="filters.minArea ?? areaBounds.min"
          :min="areaBounds.min"
          :max="areaBounds.max"
          suffix=" m²"
          @update:model-value="patchAreaInput('minArea', $event)"
        />
        <span class="ur-filter-range-sep">–</span>
        <InputNumber
          :model-value="filters.maxArea ?? areaBounds.max"
          :min="areaBounds.min"
          :max="areaBounds.max"
          suffix=" m²"
          @update:model-value="patchAreaInput('maxArea', $event)"
        />
      </div>
    </section>

    <Divider />

    <section class="ur-filter-section">
      <label class="ur-filter-label">City</label>
      <Select
        :model-value="filters.city"
        :options="cityOptions"
        option-label="label"
        option-value="value"
        placeholder="Any city"
        show-clear
        class="ur-filter-select"
        @update:model-value="onPatch({ city: $event ?? undefined })"
      />
    </section>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Neighborhood</label>
      <Select
        :model-value="filters.neighborhood"
        :options="neighborhoodOptions"
        option-label="label"
        option-value="value"
        placeholder="Any area"
        show-clear
        class="ur-filter-select"
        @update:model-value="onPatch({ neighborhood: $event ?? undefined })"
      />
    </section>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Available from</label>
      <p class="ur-filter-hint">
        Filters by contract start date only. The lease end date depends on your agreement with the
        landlord — not shown here.
      </p>
      <DatePicker v-model="availableFromDate" date-format="dd/mm/yy" show-icon fluid />
    </section>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Available until</label>
      <p class="ur-filter-hint">Latest contract start date to include in results.</p>
      <DatePicker v-model="availableToDate" date-format="dd/mm/yy" show-icon fluid />
    </section>

    <Divider />

    <section class="ur-filter-section">
      <label class="ur-filter-label">People in room</label>
      <Slider
        v-model="peopleInRoomRange"
        :min="1"
        :max="peopleInRoomMax"
        :step="1"
        range
        class="ur-filter-slider"
      />
    </section>

    <section class="ur-filter-section">
      <label class="ur-filter-label">Total people in home</label>
      <Slider
        v-model="totalPeopleRange"
        :min="1"
        :max="totalPeopleMax"
        :step="1"
        range
        class="ur-filter-slider"
      />
    </section>

    <Divider />

    <section class="ur-filter-section ur-filter-tristate">
      <label class="ur-filter-label">All inclusive</label>
      <SelectButton
        :model-value="boolToTriState(filters.isAllInclusive)"
        :options="triStateOptions"
        option-label="label"
        option-value="value"
        @update:model-value="patchTriState('isAllInclusive', $event)"
      />
    </section>

    <section v-if="filters.isAllInclusive === false" class="ur-filter-section">
      <label class="ur-filter-label">Approx. bills (€/mo)</label>
      <Slider
        v-model="billsRange"
        :min="billsBounds.min"
        :max="billsBounds.max"
        :step="5"
        range
        class="ur-filter-slider"
      />
    </section>

    <section class="ur-filter-section ur-filter-tristate">
      <label class="ur-filter-label">Residenza</label>
      <SelectButton
        :model-value="boolToTriState(filters.hasResidenza)"
        :options="triStateOptions"
        option-label="label"
        option-value="value"
        @update:model-value="patchTriState('hasResidenza', $event)"
      />
    </section>

    <section class="ur-filter-section ur-filter-tristate">
      <label class="ur-filter-label">Private bathroom</label>
      <SelectButton
        :model-value="boolToTriState(filters.hasPrivateBathroom)"
        :options="triStateOptions"
        option-label="label"
        option-value="value"
        @update:model-value="patchTriState('hasPrivateBathroom', $event)"
      />
    </section>

    <section class="ur-filter-section ur-filter-tristate">
      <label class="ur-filter-label">Agency fee</label>
      <SelectButton
        :model-value="boolToTriState(filters.hasAgencyFee)"
        :options="triStateOptions"
        option-label="label"
        option-value="value"
        @update:model-value="patchTriState('hasAgencyFee', $event)"
      />
    </section>

    <section class="ur-filter-section ur-filter-tristate">
      <label class="ur-filter-label">Deposit required</label>
      <SelectButton
        :model-value="boolToTriState(filters.hasDeposit)"
        :options="triStateOptions"
        option-label="label"
        option-value="value"
        @update:model-value="patchTriState('hasDeposit', $event)"
      />
    </section>

    <section v-if="filters.hasDeposit !== false" class="ur-filter-section">
      <label class="ur-filter-label">Deposit amount (€)</label>
      <div class="ur-filter-range-inputs">
        <InputNumber
          :model-value="filters.minDeposit"
          :min="depositBounds.min"
          :max="depositBounds.max"
          placeholder="Min"
          suffix=" €"
          @update:model-value="onPatch({ minDeposit: $event ?? undefined })"
        />
        <span class="ur-filter-range-sep">–</span>
        <InputNumber
          :model-value="filters.maxDeposit"
          :min="depositBounds.min"
          :max="depositBounds.max"
          placeholder="Max"
          suffix=" €"
          @update:model-value="onPatch({ maxDeposit: $event ?? undefined })"
        />
      </div>
    </section>
  </aside>
</template>
