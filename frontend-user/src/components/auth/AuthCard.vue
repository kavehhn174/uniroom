<script setup lang="ts">
import Card from 'primevue/card'

defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <Card class="ur-auth-card">
    <template #title>
      <h2 class="ur-auth-card__title">{{ title }}</h2>
    </template>
    <template v-if="subtitle" #subtitle>
      <p class="ur-auth-card__subtitle">{{ subtitle }}</p>
    </template>
    <template #content>
      <slot />
    </template>
  </Card>
</template>

<style scoped lang="scss">
.ur-auth-card {
  width: min(100%, 26rem);
  background: var(--ur-surface-elevated);
  border: 1px solid var(--ur-border);
  box-shadow: var(--ur-card-shadow);

  :deep(.p-card-body) {
    padding-top: 0.25rem;
  }
}

.ur-auth-card__title {
  margin: 0;
  font-family: var(--ur-font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--ur-ink);
}

.ur-auth-card__subtitle {
  margin: 0.25rem 0 0;
  color: var(--ur-ink-muted);
  font-size: 0.9375rem;
  line-height: 1.45;
}
</style>
