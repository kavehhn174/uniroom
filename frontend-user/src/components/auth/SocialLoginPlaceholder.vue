<script setup lang="ts">
import Button from 'primevue/button'
import { FEATURES } from '@/constants/features'
</script>

<template>
  <div v-if="FEATURES.googleOAuth" class="ur-social">
    <Button label="Continue with Google" icon="pi pi-google" outlined class="w-full" disabled />
  </div>
  <p v-else class="ur-text-muted ur-social-hint">
    <!-- TODO: enable when VITE_FEATURE_GOOGLE_OAUTH=true -->
    Google sign-in coming soon.
  </p>
</template>
