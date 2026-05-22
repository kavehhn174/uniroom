<script setup lang="ts">
import Tag from 'primevue/tag'
import type { ListingListItem } from '@/types/listing'

defineProps<{ listing: ListingListItem; compact?: boolean }>()
</script>

<template>
  <div class="ur-listing-badges" :class="{ 'ur-listing-badges--compact': compact }">
    <Tag v-if="listing.billingType === 'inclusive'" value="All inclusive" severity="secondary" rounded />
    <Tag v-if="listing.hasPrivateBathroom" value="Private bath" severity="secondary" rounded />
    <Tag v-if="listing.hasResidenza" value="Residenza" severity="secondary" rounded />
    <Tag v-if="listing.hasAgencyFee" value="Agency fee" severity="secondary" rounded />
  </div>
</template>
