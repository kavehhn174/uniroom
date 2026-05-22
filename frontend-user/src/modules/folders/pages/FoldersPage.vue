<script setup lang="ts">
import AppPage from '@/components/common/AppPage.vue'
import { LIMITS } from '@/constants/limits'
</script>

<template>
  <AppPage
    title="Folders"
    :description="`Organize saved listings — up to ${LIMITS.MAX_SAVED_FOLDERS} folders.`"
  />
</template>
