<script setup lang="ts">
import { onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import AppPage from '@/components/common/AppPage.vue'
import { useAuth } from '@/composables/useAuth'
import { useListingsMineStore } from '@/app/store/listings-mine'
import { useSavedStore } from '@/app/store/saved'
import { ROUTE_NAMES } from '@/constants/routes'
import { LIMITS } from '@/constants/limits'

const { user } = useAuth()
const mine = useListingsMineStore()
const saved = useSavedStore()

onMounted(() => {
  mine.fetchMine()
  saved.fetchSaved()
})
</script>

<template>
  <AppPage title="Dashboard" :description="`Hello${user?.displayName ? `, ${user.displayName}` : ''}`">
    <div class="ur-dashboard-grid">
      <Card>
        <template #title>Your listings</template>
        <template #content>
          <p class="ur-dashboard-stat">{{ mine.liveCount }} / {{ LIMITS.MAX_LIVE_LISTINGS }} live</p>
          <Button
            label="My listings"
            icon="pi pi-list"
            size="small"
            as="router-link"
            :to="{ name: ROUTE_NAMES.MY_LISTINGS }"
          />
        </template>
      </Card>

      <Card>
        <template #title>Saved</template>
        <template #content>
          <p class="ur-dashboard-stat">{{ saved.items.length }} saved</p>
          <Button
            label="View saved"
            icon="pi pi-bookmark"
            size="small"
            severity="secondary"
            as="router-link"
            :to="{ name: ROUTE_NAMES.SAVED }"
          />
        </template>
      </Card>

      <Card>
        <template #title>Quick actions</template>
        <template #content>
          <div class="ur-stack">
            <Button
              label="Browse listings"
              icon="pi pi-search"
              outlined
              as="router-link"
              :to="{ name: ROUTE_NAMES.BROWSE }"
            />
            <Button
              v-if="mine.canCreateMore"
              label="Post a listing"
              icon="pi pi-plus"
              as="router-link"
              :to="{ name: ROUTE_NAMES.CREATE_LISTING }"
            />
          </div>
        </template>
      </Card>
    </div>
  </AppPage>
</template>

<style scoped>
.ur-dashboard-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
}

.ur-dashboard-stat {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0 0 1rem;
  color: var(--p-primary-color);
}
</style>
