<script setup lang="ts">
import AppPage from '@/components/common/AppPage.vue'
import { LISTING_FORM_STEPS } from '@/constants/listings'
</script>

<template>
  <AppPage
    title="Post a listing"
    description="Multi-step form (7 steps) — see ARCHITECTURE.md for field groups."
  >
    <ul class="ur-steps-preview">
      <li v-for="step in LISTING_FORM_STEPS" :key="step.id">
        <i :class="step.icon" /> {{ step.label }}
      </li>
    </ul>
  </AppPage>
</template>

<style scoped>
.ur-steps-preview {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
