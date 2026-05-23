<script setup lang="ts">
import { ref } from 'vue'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'
import { useAppToast } from '@/composables/useToast'

const props = defineProps<{
  listingId: string
}>()

const visible = defineModel<boolean>('visible', { required: true })

const toast = useAppToast()
const reason = ref<string | null>(null)
const details = ref('')
const submitting = ref(false)

const reasonOptions = [
  { label: 'Suspected Scam', value: 'scam' },
  { label: 'Spam', value: 'spam' },
  { label: 'Unavailable', value: 'unavailable' },
]

function resetForm() {
  reason.value = null
  details.value = ''
}

function onHide() {
  resetForm()
}

async function onSubmit() {
  if (!reason.value) {
    toast.error('Select a reason', 'Please choose why you are reporting this ad.')
    return
  }

  submitting.value = true
  try {
    // UI-only for now — wire to backend when report endpoint exists.
    await new Promise((r) => setTimeout(r, 400))
    toast.success('Report submitted', 'Thank you. We will review this listing.')
    visible.value = false
    resetForm()
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    header="Report this Ad"
    :style="{ width: 'min(100%, 28rem)' }"
    @hide="onHide"
  >
    <form class="ur-report-form ur-stack" @submit.prevent="onSubmit">
      <div class="ur-field">
        <label for="report-reason" class="ur-field__label">Reason</label>
        <Select
          id="report-reason"
          v-model="reason"
          :options="reasonOptions"
          option-label="label"
          option-value="value"
          placeholder="Select a reason"
          fluid
        />
      </div>

      <div class="ur-field">
        <label for="report-details" class="ur-field__label">Details (optional)</label>
        <Textarea
          id="report-details"
          v-model="details"
          rows="4"
          auto-resize
          placeholder="Describe what seems wrong…"
          fluid
        />
      </div>

      <input type="hidden" name="listingId" :value="props.listingId" />

      <div class="ur-form-actions">
        <Button type="button" label="Cancel" severity="secondary" text @click="visible = false" />
        <Button type="submit" label="Submit report" icon="pi pi-flag" :loading="submitting" />
      </div>
    </form>
  </Dialog>
</template>

<style scoped lang="scss">
.ur-report-form .ur-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.ur-field__label {
  font-size: 0.875rem;
  font-weight: 500;
}

.ur-form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
</style>
