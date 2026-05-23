<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import AppPage from '@/components/common/AppPage.vue'
import { useAppToast } from '@/composables/useToast'

const toast = useAppToast()
const deleteDialogVisible = ref(false)
const deleting = ref(false)

function onDeleteAccount() {
  deleteDialogVisible.value = true
}

async function confirmDeleteAccount() {
  deleting.value = true
  try {
    // UI-only — wire to DELETE /user/me (or similar) when backend supports it.
    await new Promise((r) => setTimeout(r, 500))
    toast.info('Account deletion', 'Deletion API not wired yet — confirmation flow is ready.')
    deleteDialogVisible.value = false
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <AppPage
    title="Account settings"
    description="Email, password, and data deletion."
  >
    <section class="ur-account-section ur-stack">
      <h2>Email & password</h2>
      <p class="ur-text-muted">Update credentials — coming soon.</p>
    </section>

    <section class="ur-account-section ur-account-section--danger ur-stack">
      <h2>Delete account</h2>
      <p class="ur-text-muted">
        Permanently delete your account and all associated data (listings, saved items, profile). This
        action cannot be undone.
      </p>
      <Button
        label="Delete Account and All Associated Data"
        icon="pi pi-trash"
        severity="danger"
        @click="onDeleteAccount"
      />
    </section>

    <Dialog
      v-model:visible="deleteDialogVisible"
      modal
      header="Delete account?"
      :style="{ width: 'min(100%, 26rem)' }"
    >
      <p class="ur-delete-warning">
        This will permanently remove your account, listings, saved searches, and profile data. You will
        not be able to recover this information.
      </p>
      <template #footer>
        <Button label="Cancel" severity="secondary" text @click="deleteDialogVisible = false" />
        <Button
          label="Yes, delete everything"
          icon="pi pi-trash"
          severity="danger"
          :loading="deleting"
          @click="confirmDeleteAccount"
        />
      </template>
    </Dialog>
  </AppPage>
</template>

<style scoped lang="scss">
.ur-account-section {
  padding: 1.25rem;
  border: 1px solid var(--p-content-border-color);
  border-radius: var(--ur-radius-lg);
  max-width: 36rem;

  h2 {
    margin: 0;
    font-size: 1.125rem;
  }
}

.ur-account-section--danger {
  border-color: color-mix(in srgb, var(--p-red-400) 50%, transparent);
  background: color-mix(in srgb, var(--p-red-50) 40%, transparent);
}

.ur-delete-warning {
  margin: 0;
  line-height: 1.5;
}
</style>
