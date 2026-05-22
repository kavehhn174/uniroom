<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import AppPage from '@/components/common/AppPage.vue'
import ListingCard from '@/components/listings/ListingCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import PageSkeleton from '@/components/common/PageSkeleton.vue'
import { useSavedStore } from '@/app/store/saved'
import Button from 'primevue/button'
import { ROUTE_NAMES } from '@/constants/routes'

const store = useSavedStore()
const { items, loading, error } = storeToRefs(store)

onMounted(() => store.fetchSaved())
</script>

<template>
  <AppPage title="Saved listings" description="Listings you bookmarked for later.">
    <ErrorState v-if="error" :message="error" @retry="store.fetchSaved()" />
    <PageSkeleton v-else-if="loading && !items.length" />
    <EmptyState
      v-else-if="!items.length"
      title="Nothing saved yet"
      description="Browse listings and tap the bookmark icon to save them here."
    >
      <Button label="Browse listings" as="router-link" :to="{ name: ROUTE_NAMES.BROWSE }" class="mt-3" />
    </EmptyState>
    <div v-else class="ur-grid-listings">
      <ListingCard v-for="item in items" :key="item.id" :listing="item.listing" />
    </div>
  </AppPage>
</template>
