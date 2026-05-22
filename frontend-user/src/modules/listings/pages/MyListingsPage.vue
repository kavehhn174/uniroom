<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import AppPage from '@/components/common/AppPage.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import PageSkeleton from '@/components/common/PageSkeleton.vue'
import { useListingsMineStore } from '@/app/store/listings-mine'
import { formatEur } from '@/utils/currency'
import { ROUTE_NAMES } from '@/constants/routes'
import { LIMITS } from '@/constants/limits'

const store = useListingsMineStore()
const { items, loading, error, liveCount, canCreateMore } = storeToRefs(store)

onMounted(() => store.fetchMine())
</script>

<template>
  <AppPage
    title="My listings"
    :description="`Up to ${LIMITS.MAX_LIVE_LISTINGS} live listings on the free tier.`"
  >
    <div class="ur-my-toolbar">
      <Tag :value="`${liveCount} live`" severity="success" />
      <Button
        v-if="canCreateMore"
        label="New listing"
        icon="pi pi-plus"
        size="small"
        as="router-link"
        :to="{ name: ROUTE_NAMES.CREATE_LISTING }"
      />
    </div>

    <ErrorState v-if="error" :message="error" @retry="store.fetchMine()" />
    <PageSkeleton v-else-if="loading && !items.length" />
    <EmptyState v-else-if="!items.length" title="No listings yet" description="Post your first room or house listing.">
      <Button
        label="Create listing"
        icon="pi pi-plus"
        as="router-link"
        :to="{ name: ROUTE_NAMES.CREATE_LISTING }"
        class="mt-3"
      />
    </EmptyState>
    <ul v-else class="ur-my-list">
      <li v-for="listing in items" :key="listing.id" class="ur-my-list__item">
        <div>
          <strong>{{ listing.neighborhood }}</strong>
          <span class="ur-text-muted"> · {{ formatEur(listing.rentPrice) }}/mo</span>
        </div>
        <Tag :value="listing.status ?? 'live'" :severity="listing.status === 'live' ? 'success' : 'secondary'" />
        <Button
          label="View"
          text
          size="small"
          as="router-link"
          :to="{ name: ROUTE_NAMES.LISTING_DETAIL, params: { id: listing.id } }"
        />
      </li>
    </ul>
  </AppPage>
</template>

<style scoped>
.ur-my-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.ur-my-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.ur-my-list__item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  background: var(--ur-surface-elevated);
  border: 1px solid var(--ur-border);
  border-radius: var(--ur-radius-md);
}
</style>
