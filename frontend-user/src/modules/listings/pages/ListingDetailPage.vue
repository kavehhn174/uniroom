<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import Tag from 'primevue/tag'
import Divider from 'primevue/divider'
import AppPage from '@/components/common/AppPage.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import PageSkeleton from '@/components/common/PageSkeleton.vue'
import Button from 'primevue/button'
import ListingBadgeList from '@/components/listings/ListingBadgeList.vue'
import ListingSafetyBanner from '@/components/listings/ListingSafetyBanner.vue'
import ReportListingDialog from '@/components/listings/ReportListingDialog.vue'
import SaveListingButton from '@/components/listings/SaveListingButton.vue'
import { listingsApi } from '@/services/api'
import { unwrapApiData } from '@/services/api/unwrap'
import { mapListingDetail } from '@/services/mappers/listing.mapper'
import { formatEur } from '@/utils/currency'
import { formatDate } from '@/utils/date'
import type { ListingDetail } from '@/types/listing'

const route = useRoute()
const listing = ref<ListingDetail | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)
const reportDialogVisible = ref(false)

const id = computed(() => String(route.params.id))

onMounted(async () => {
  loading.value = true
  error.value = null
  try {
    const res = await listingsApi.getById(id.value)
    listing.value = mapListingDetail(unwrapApiData(res) as Record<string, unknown>)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Listing not found'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppPage v-if="loading" title="Loading…">
    <PageSkeleton />
  </AppPage>

  <AppPage v-else-if="error || !listing" title="Listing">
    <ErrorState :message="error ?? 'Not found'" />
  </AppPage>

  <AppPage
    v-else
    :title="listing.neighborhood || listing.city"
    :description="`${listing.city} · ${listing.propertyType === 'room' ? 'Room' : 'House'} · ${formatEur(listing.rentPrice)}/mo`"
  >
    <ListingSafetyBanner />

    <div class="ur-detail-actions">
      <Button
        label="Report this Ad"
        icon="pi pi-flag"
        severity="danger"
        outlined
        @click="reportDialogVisible = true"
      />
    </div>

    <ReportListingDialog
      v-model:visible="reportDialogVisible"
      :listing-id="listing.id"
    />

    <div class="ur-detail-grid">
      <section class="ur-detail-media">
        <div v-if="listing.photos.length" class="ur-detail-gallery">
          <img v-for="(src, i) in listing.photos" :key="i" :src="src" :alt="listing.neighborhood" />
        </div>
        <div v-else class="ur-detail-placeholder">
          <i class="pi pi-image" />
          <span>No photos</span>
        </div>
        <SaveListingButton
          class="ur-detail-save"
          :listing-id="listing.id"
          :is-saved="listing.isSaved"
        />
      </section>

      <section class="ur-stack-lg">
        <p class="ur-detail-price">{{ formatEur(listing.rentPrice) }} <span>/ month</span></p>
        <ListingBadgeList :listing="listing" />
        <p v-if="listing.description">{{ listing.description }}</p>
        <Divider />
        <dl class="ur-detail-facts">
          <div v-if="listing.availabilityDate">
            <dt>Contract start</dt>
            <dd>
              {{ formatDate(listing.availabilityDate) }}
              <span class="ur-detail-facts__note">
                Listing availability — lease end depends on your contract with the landlord.
              </span>
            </dd>
          </div>
          <div v-if="listing.city">
            <dt>City</dt>
            <dd>{{ listing.city }}</dd>
          </div>
          <div v-if="listing.peopleInRoom">
            <dt>People in room</dt>
            <dd>{{ listing.peopleInRoom }}</dd>
          </div>
          <div v-if="listing.totalPeople">
            <dt>Housemates</dt>
            <dd>{{ listing.totalPeople }}</dd>
          </div>
          <div v-if="listing.exactLocation">
            <dt>Area</dt>
            <dd>{{ listing.exactLocation }}</dd>
          </div>
        </dl>
        <Divider />
        <h3>Contact</h3>
        <ul v-if="listing.contact.phone || listing.contact.email" class="ur-contact-list">
          <li v-if="listing.contact.phone">
            <i class="pi pi-phone" /> {{ listing.contact.phone }}
          </li>
          <li v-if="listing.contact.email">
            <i class="pi pi-envelope" /> {{ listing.contact.email }}
          </li>
        </ul>
        <p v-else class="ur-text-muted">Contact details not provided.</p>
        <Tag
          v-if="listing.ownerDisplayName"
          :value="`Posted by ${listing.ownerDisplayName}`"
          severity="secondary"
        />
      </section>
    </div>
  </AppPage>
</template>

<style scoped lang="scss">
.ur-detail-actions {
  margin-bottom: 1rem;
}

.ur-detail-media {
  position: relative;
}

.ur-detail-gallery img {
  width: 100%;
  border-radius: var(--ur-radius-lg);
  margin-bottom: 0.75rem;
}

.ur-detail-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 14rem;
  background: var(--p-surface-100);
  border-radius: var(--ur-radius-lg);
  color: var(--ur-ink-muted);

  .pi {
    font-size: 2rem;
  }
}

.ur-detail-price span {
  font-size: 1rem;
  font-weight: 400;
  color: var(--ur-ink-muted);
}

.ur-detail-facts {
  display: grid;
  gap: 0.75rem;
  margin: 0;

  dt {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--ur-ink-muted);
  }

  dd {
    margin: 0.125rem 0 0;
    font-weight: 500;
  }
}

.ur-detail-facts__note {
  display: block;
  margin-top: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 400;
  color: var(--p-text-muted-color);
  line-height: 1.4;
}

.ur-contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
}

.ur-detail-save {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
}
</style>
