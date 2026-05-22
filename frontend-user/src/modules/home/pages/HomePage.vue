<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Button from 'primevue/button'
import ListingCard from '@/components/listings/ListingCard.vue'
import ListingCardSkeleton from '@/components/listings/ListingCardSkeleton.vue'
import { ROUTE_NAMES } from '@/constants/routes'
import { useAuth } from '@/composables/useAuth'
import { listingsApi } from '@/services/api'
import { unwrapApiData } from '@/services/api/unwrap'
import { mapListingListItem } from '@/services/mappers/listing.mapper'
import type { ListingListItem } from '@/types/listing'

const { isAuthenticated } = useAuth()

const listings = ref<ListingListItem[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await listingsApi.list({
      page: 1,
      limit: 6,
      sortBy: 'createdAt',
      sortOrder: 'desc',
      includeFacets: false,
    })
    const payload = unwrapApiData(res)
    const list = Array.isArray(payload.data) ? payload.data : []
    listings.value = list.map((row) => mapListingListItem(row as Record<string, unknown>))
  } catch {
    listings.value = []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section class="ur-page ur-container">
    <div class="ur-hero" style="padding: clamp(2rem, 5vw, 3rem)">
      <h1 class="ur-hero__title">Find your next room in Bologna</h1>
      <p class="ur-hero__lead">
        UniRoom connects University of Bologna students with rooms and shared houses — browse listings,
        save favorites, and post your own in minutes.
      </p>
      <div class="ur-hero-actions">
        <Button label="Browse listings" icon="pi pi-search" as="router-link" :to="{ name: ROUTE_NAMES.BROWSE }" />
        <Button
          v-if="!isAuthenticated"
          label="Get started"
          severity="secondary"
          outlined
          icon="pi pi-user-plus"
          as="router-link"
          :to="{ name: ROUTE_NAMES.REGISTER }"
        />
        <Button
          v-else
          label="Dashboard"
          severity="secondary"
          outlined
          icon="pi pi-th-large"
          as="router-link"
          :to="{ name: ROUTE_NAMES.DASHBOARD }"
        />
      </div>
    </div>

    <section class="ur-home-listings" aria-labelledby="home-listings-heading">
      <div class="ur-home-listings__head">
        <div>
          <h2 id="home-listings-heading" class="ur-home-listings__title">Fresh on UniRoom</h2>
          <p class="ur-home-listings__sub">Recently posted rooms and houses</p>
        </div>
        <Button
          label="View all"
          severity="secondary"
          text
          icon="pi pi-arrow-right"
          icon-pos="right"
          as="router-link"
          :to="{ name: ROUTE_NAMES.BROWSE }"
        />
      </div>

      <div v-if="loading" class="ur-grid-listings">
        <ListingCardSkeleton v-for="n in 6" :key="n" />
      </div>

      <div v-else-if="listings.length" class="ur-grid-listings">
        <ListingCard v-for="listing in listings" :key="listing.id" :listing="listing" />
      </div>

      <p v-else class="ur-home-listings__sub">No listings yet — check back soon or post the first one.</p>
    </section>
  </section>
</template>

<style scoped>
.ur-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
