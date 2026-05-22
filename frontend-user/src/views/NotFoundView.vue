<script setup lang="ts">
import AppPage from '@/components/common/AppPage.vue'
import Button from 'primevue/button'
</script>

<template>
  <AppPage title="Page not found" description="The page you requested does not exist.">
    <Button label="Go home" as="router-link" to="/" />
  </AppPage>
</template>
