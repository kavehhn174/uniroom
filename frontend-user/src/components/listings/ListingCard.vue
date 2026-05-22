<script setup lang="ts">
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import type { ListingListItem } from '@/types/listing'
import { formatEur } from '@/utils/currency'
import { formatAvailability } from '@/utils/date'
import ListingBadgeList from './ListingBadgeList.vue'
import SaveListingButton from './SaveListingButton.vue'

defineProps<{ listing: ListingListItem }>()
</script>

<template>
  <Card class="ur-listing-card">
    <template #header>
      <div class="ur-listing-card__media">
        <img
          v-if="listing.thumbnailUrl"
          :src="listing.thumbnailUrl"
          :alt="`${listing.neighborhood}, ${listing.city}`"
          loading="lazy"
        />
        <div v-else class="ur-listing-card__placeholder">No photo</div>

        <div class="ur-listing-card__save">
          <SaveListingButton :listing-id="listing.id" :is-saved="listing.isSaved" />
        </div>

        <div v-if="listing.availabilityDate" class="ur-listing-card__meta">
          <Tag
            :value="`From ${formatAvailability(listing.availabilityDate)}`"
            severity="secondary"
            class="ur-listing-card__avail-tag"
          />
        </div>
      </div>
    </template>

    <template #title>
      <div class="ur-listing-card__location">
        <span class="ur-listing-card__city">{{ listing.city }}</span>
        <RouterLink :to="{ name: 'listing-detail', params: { id: listing.id } }">
          {{ listing.neighborhood || listing.city }}
        </RouterLink>
      </div>
    </template>

    <template #subtitle>
      <div class="ur-listing-card__price-row">
        <span class="ur-listing-card__price">{{ formatEur(listing.rentPrice) }} / mo</span>
        <span class="ur-listing-card__type">
          {{ listing.propertyType === 'room' ? 'Room' : 'House' }}
        </span>
      </div>
    </template>

    <template #content>
      <div v-if="listing.availabilityDate" class="ur-listing-card__avail-row">
        <span class="ur-listing-card__avail-note">
          Contract start · lease end depends on your agreement
        </span>
      </div>
      <ListingBadgeList :listing="listing" compact />
    </template>
  </Card>
</template>
