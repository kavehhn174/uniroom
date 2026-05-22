import type { LocationQuery } from 'vue-router'
import type { ListingFilters, ListingPropertyType } from '@/types/listing'

const BOOL_KEYS = [
  'isAllInclusive',
  'hasResidenza',
  'hasPrivateBathroom',
  'hasAgencyFee',
  'hasDeposit',
] as const

const NUMBER_KEYS = [
  'minPrice',
  'maxPrice',
  'minArea',
  'maxArea',
  'minApproximateBillsCost',
  'maxApproximateBillsCost',
  'minDeposit',
  'maxDeposit',
  'minPeopleInRoom',
  'maxPeopleInRoom',
  'minTotalPeopleInHouse',
  'maxTotalPeopleInHouse',
  'page',
  'limit',
] as const

function readQueryValue(query: LocationQuery, key: string): string | undefined {
  const raw = query[key]
  if (Array.isArray(raw)) return raw[0] ?? undefined
  if (raw == null) return undefined
  return String(raw)
}

function parseBool(value: string | undefined): boolean | undefined {
  if (value === 'true' || value === '1') return true
  if (value === 'false' || value === '0') return false
  return undefined
}

function parseNumber(value: string | undefined): number | undefined {
  if (value == null || value === '') return undefined
  const n = Number(value)
  return Number.isFinite(n) ? n : undefined
}

export function queryToFilters(query: LocationQuery): ListingFilters {
  const filters: ListingFilters = {}

  const type = readQueryValue(query, 'type')
  if (type === 'room' || type === 'house') filters.type = type

  NUMBER_KEYS.forEach((key) => {
    const n = parseNumber(readQueryValue(query, key))
    if (n != null) filters[key] = n
  })

  BOOL_KEYS.forEach((key) => {
    const b = parseBool(readQueryValue(query, key))
    if (b !== undefined) filters[key] = b
  })

  const city = readQueryValue(query, 'city')
  if (city) filters.city = city

  const neighborhood = readQueryValue(query, 'neighborhood')
  if (neighborhood) filters.neighborhood = neighborhood

  const availableFrom = readQueryValue(query, 'availableFrom')
  if (availableFrom) filters.availableFrom = availableFrom

  const availableTo = readQueryValue(query, 'availableTo')
  if (availableTo) filters.availableTo = availableTo

  const sortBy = readQueryValue(query, 'sortBy')
  if (sortBy) filters.sortBy = sortBy

  const sortOrder = readQueryValue(query, 'sortOrder')
  if (sortOrder === 'asc' || sortOrder === 'desc') filters.sortOrder = sortOrder

  return filters
}

export function filtersToQuery(filters: ListingFilters): Record<string, string> {
  const query: Record<string, string> = {}

  if (filters.type) query.type = filters.type

  NUMBER_KEYS.forEach((key) => {
    const value = filters[key]
    if (value != null) query[key] = String(value)
  })

  BOOL_KEYS.forEach((key) => {
    const value = filters[key]
    if (value !== undefined) query[key] = value ? 'true' : 'false'
  })

  if (filters.city) query.city = filters.city
  if (filters.neighborhood) query.neighborhood = filters.neighborhood
  if (filters.availableFrom) query.availableFrom = filters.availableFrom
  if (filters.availableTo) query.availableTo = filters.availableTo
  if (filters.sortBy) query.sortBy = filters.sortBy
  if (filters.sortOrder) query.sortOrder = filters.sortOrder

  return query
}

export interface ActiveFilterChip {
  id: string
  label: string
  patch: Partial<ListingFilters>
}

export function getActiveFilterChips(filters: ListingFilters): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = []

  if (filters.type) {
    chips.push({
      id: 'type',
      label: filters.type === 'room' ? 'Room' : 'House',
      patch: { type: undefined },
    })
  }

  if (filters.city) {
    chips.push({ id: 'city', label: filters.city, patch: { city: undefined } })
  }

  if (filters.neighborhood) {
    chips.push({
      id: 'neighborhood',
      label: filters.neighborhood,
      patch: { neighborhood: undefined },
    })
  }

  if (filters.minPrice != null || filters.maxPrice != null) {
    const parts: string[] = []
    if (filters.minPrice != null) parts.push(`€${filters.minPrice}+`)
    if (filters.maxPrice != null) parts.push(`≤€${filters.maxPrice}`)
    chips.push({
      id: 'price',
      label: `Rent ${parts.join(' ')}`,
      patch: { minPrice: undefined, maxPrice: undefined },
    })
  }

  if (filters.minArea != null || filters.maxArea != null) {
    const parts: string[] = []
    if (filters.minArea != null) parts.push(`${filters.minArea}m²+`)
    if (filters.maxArea != null) parts.push(`≤${filters.maxArea}m²`)
    chips.push({
      id: 'area',
      label: `Area ${parts.join(' ')}`,
      patch: { minArea: undefined, maxArea: undefined },
    })
  }

  if (filters.isAllInclusive === true) {
    chips.push({
      id: 'isAllInclusive',
      label: 'All inclusive',
      patch: { isAllInclusive: undefined },
    })
  } else if (filters.isAllInclusive === false) {
    chips.push({
      id: 'isAllInclusive',
      label: 'Bills excluded',
      patch: { isAllInclusive: undefined },
    })
  }

  if (filters.hasResidenza === true) {
    chips.push({ id: 'hasResidenza', label: 'Residenza', patch: { hasResidenza: undefined } })
  } else if (filters.hasResidenza === false) {
    chips.push({ id: 'hasResidenza', label: 'No residenza', patch: { hasResidenza: undefined } })
  }

  if (filters.hasPrivateBathroom === true) {
    chips.push({
      id: 'hasPrivateBathroom',
      label: 'Private bath',
      patch: { hasPrivateBathroom: undefined },
    })
  } else if (filters.hasPrivateBathroom === false) {
    chips.push({
      id: 'hasPrivateBathroom',
      label: 'Shared bath',
      patch: { hasPrivateBathroom: undefined },
    })
  }

  if (filters.hasAgencyFee === true) {
    chips.push({ id: 'hasAgencyFee', label: 'Agency fee', patch: { hasAgencyFee: undefined } })
  } else if (filters.hasAgencyFee === false) {
    chips.push({ id: 'hasAgencyFee', label: 'No agency fee', patch: { hasAgencyFee: undefined } })
  }

  if (filters.hasDeposit === true) {
    chips.push({ id: 'hasDeposit', label: 'Deposit required', patch: { hasDeposit: undefined } })
  } else if (filters.hasDeposit === false) {
    chips.push({ id: 'hasDeposit', label: 'No deposit', patch: { hasDeposit: undefined } })
  }

  if (filters.minDeposit != null || filters.maxDeposit != null) {
    const parts: string[] = []
    if (filters.minDeposit != null) parts.push(`€${filters.minDeposit}+`)
    if (filters.maxDeposit != null) parts.push(`≤€${filters.maxDeposit}`)
    chips.push({
      id: 'deposit',
      label: `Deposit ${parts.join(' ')}`,
      patch: { minDeposit: undefined, maxDeposit: undefined },
    })
  }

  if (filters.minApproximateBillsCost != null || filters.maxApproximateBillsCost != null) {
    chips.push({
      id: 'bills',
      label: `Bills €${filters.minApproximateBillsCost ?? 0}–${filters.maxApproximateBillsCost ?? '∞'}`,
      patch: { minApproximateBillsCost: undefined, maxApproximateBillsCost: undefined },
    })
  }

  if (filters.minPeopleInRoom != null || filters.maxPeopleInRoom != null) {
    chips.push({
      id: 'peopleInRoom',
      label: `In room ${filters.minPeopleInRoom ?? 1}–${filters.maxPeopleInRoom ?? '8'}`,
      patch: { minPeopleInRoom: undefined, maxPeopleInRoom: undefined },
    })
  }

  if (filters.minTotalPeopleInHouse != null || filters.maxTotalPeopleInHouse != null) {
    chips.push({
      id: 'totalPeople',
      label: `Housemates ${filters.minTotalPeopleInHouse ?? 1}–${filters.maxTotalPeopleInHouse ?? '8'}`,
      patch: { minTotalPeopleInHouse: undefined, maxTotalPeopleInHouse: undefined },
    })
  }

  if (filters.availableFrom) {
    chips.push({
      id: 'availableFrom',
      label: `From ${formatChipDate(filters.availableFrom)}`,
      patch: { availableFrom: undefined },
    })
  }

  if (filters.availableTo) {
    chips.push({
      id: 'availableTo',
      label: `Until ${formatChipDate(filters.availableTo)}`,
      patch: { availableTo: undefined },
    })
  }

  return chips
}

function formatChipDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function hasActiveFilters(filters: ListingFilters): boolean {
  return getActiveFilterChips(filters).length > 0
}

export const DEFAULT_BROWSE_FILTERS: ListingFilters = {
  page: 1,
  limit: 12,
  sortBy: 'createdAt',
  sortOrder: 'desc',
}

export type TriState = 'any' | 'yes' | 'no'

export function triStateToBool(state: TriState): boolean | undefined {
  if (state === 'yes') return true
  if (state === 'no') return false
  return undefined
}

export function boolToTriState(value: boolean | undefined): TriState {
  if (value === true) return 'yes'
  if (value === false) return 'no'
  return 'any'
}

export const PROPERTY_TYPE_OPTIONS: { label: string; value: ListingPropertyType | undefined }[] = [
  { label: 'Any', value: undefined },
  { label: 'Room', value: 'room' },
  { label: 'House', value: 'house' },
]
