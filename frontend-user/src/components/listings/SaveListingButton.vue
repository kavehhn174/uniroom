<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import { useAuth } from '@/composables/useAuth'
import { useSavedStore } from '@/app/store/saved'
import { useAppToast } from '@/composables/useToast'
import { normalizeApiError } from '@/services/api/errors'
import { ROUTE_NAMES } from '@/constants/routes'

const props = defineProps<{ listingId: string; isSaved?: boolean }>()

const router = useRouter()
const { isAuthenticated } = useAuth()
const saved = useSavedStore()
const toast = useAppToast()
const busy = ref(false)
const localSaved = ref(props.isSaved ?? false)

async function onClick() {
  if (!isAuthenticated.value) {
    await router.push({ name: ROUTE_NAMES.LOGIN, query: { redirect: router.currentRoute.value.fullPath } })
    return
  }
  busy.value = true
  try {
    const next = await saved.toggleSave(props.listingId)
    localSaved.value = next
    toast.success(next ? 'Saved' : 'Removed', next ? 'Added to saved listings' : 'Removed from saved')
  } catch (e) {
    toast.error('Could not update', normalizeApiError(e).message)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <Button
    :icon="localSaved || isSaved ? 'pi pi-bookmark-fill' : 'pi pi-bookmark'"
    rounded
    :severity="localSaved || isSaved ? 'primary' : 'secondary'"
    :loading="busy"
    class="ur-save-btn"
    aria-label="Save listing"
    @click="onClick"
  />
</template>

<style scoped>
.ur-save-btn {
  background: var(--ur-surface-elevated);
  border: 1px solid var(--ur-border);
}
</style>
