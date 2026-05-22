<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="ur-page ur-container">
    <header v-if="title" class="ur-page__header">
      <h1>{{ title }}</h1>
      <p v-if="description" class="ur-text-muted">{{ description }}</p>
    </header>
    <div class="ur-page__body">
      <slot />
    </div>
  </section>
</template>

<style scoped lang="scss">
.ur-page__header {
  margin-bottom: 1.5rem;

  h1 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.5rem, 4vw, 2rem);
  }
}
</style>
