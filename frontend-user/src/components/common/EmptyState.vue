<script setup lang="ts">
import Button from 'primevue/button'

defineProps<{
  title: string
  description?: string
  icon?: string
  actionLabel?: string
}>()

defineEmits<{ action: [] }>()
</script>

<template>
  <div class="ur-empty">
    <i v-if="icon" :class="icon" class="ur-empty__icon" />
    <h2>{{ title }}</h2>
    <p v-if="description" class="ur-text-muted">{{ description }}</p>
    <Button v-if="actionLabel" :label="actionLabel" @click="$emit('action')" />
    <slot />
  </div>
</template>

<style scoped lang="scss">
.ur-empty {
  text-align: center;
  padding: 3rem 1rem;
}

.ur-empty__icon {
  font-size: 2.5rem;
  color: var(--p-primary-400);
  margin-bottom: 1rem;
}
</style>
