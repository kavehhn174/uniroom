<script setup lang="ts">
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import { storeToRefs } from 'pinia'
import { useUiStore } from '@/app/store/ui'
import { ROUTE_NAMES } from '@/constants/routes'

withDefaults(defineProps<{ variant?: 'public' | 'app' }>(), { variant: 'public' })

const ui = useUiStore()
const { mobileNavOpen } = storeToRefs(ui)
</script>

<template>
  <Button
    class="ur-mobile-trigger"
    icon="pi pi-bars"
    text
    rounded
    aria-label="Open menu"
    @click="mobileNavOpen = true"
  />
  <Drawer v-model:visible="mobileNavOpen" position="right" header="Menu">
    <nav class="ur-mobile-nav">
      <RouterLink :to="{ name: ROUTE_NAMES.BROWSE }" @click="mobileNavOpen = false">Browse</RouterLink>
      <RouterLink :to="{ name: ROUTE_NAMES.SAVED }" @click="mobileNavOpen = false">Saved</RouterLink>
      <RouterLink :to="{ name: ROUTE_NAMES.DASHBOARD }" @click="mobileNavOpen = false">Dashboard</RouterLink>
    </nav>
  </Drawer>
</template>

<style scoped lang="scss">
.ur-mobile-trigger {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  z-index: 90;
}

@media (min-width: 64rem) {
  .ur-mobile-trigger {
    display: none;
  }
}

.ur-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
