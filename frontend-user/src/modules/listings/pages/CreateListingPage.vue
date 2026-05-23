<script setup lang="ts">
import Button from 'primevue/button'
import AppPage from '@/components/common/AppPage.vue'
import ListingLegalAcknowledgement from '@/components/legal/ListingLegalAcknowledgement.vue'
import { useFormState } from '@/composables/useFormState'
import { useAppToast } from '@/composables/useToast'
import { LISTING_FORM_STEPS } from '@/constants/listings'

type CreateListingForm = {
  confirmListingLegal: boolean
}

const toast = useAppToast()

const { values, submitting, validate, touch, fieldError } = useFormState<CreateListingForm>(
  { confirmListingLegal: false },
  {
    confirmListingLegal: [
      (v) =>
        v === true
          ? null
          : 'You must confirm your legal right to rent or sublet and accept platform liability terms',
    ],
  },
)

function onSubmit() {
  if (!validate()) {
    touch('confirmListingLegal')
    return
  }

  submitting.value = true
  try {
    toast.info('Listing wizard', 'Complete the multi-step form when implemented — legal acknowledgement accepted.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <AppPage
    title="Post a listing"
    description="Multi-step form (7 steps) — see ARCHITECTURE.md for field groups."
  >
    <form class="ur-stack-lg" @submit.prevent="onSubmit">
      <ul class="ur-steps-preview">
        <li v-for="step in LISTING_FORM_STEPS" :key="step.id">
          <i :class="step.icon" /> {{ step.label }}
        </li>
      </ul>

      <ListingLegalAcknowledgement
        v-model="values.confirmListingLegal"
        :error="fieldError('confirmListingLegal')"
        @update:model-value="touch('confirmListingLegal')"
      />

      <div class="ur-form-actions">
        <Button
          type="submit"
          label="Continue"
          icon="pi pi-arrow-right"
          :loading="submitting"
          :disabled="!values.confirmListingLegal"
        />
      </div>
    </form>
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
