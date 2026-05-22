<script setup lang="ts">
defineProps<{
  steps: { id: string; label: string }[]
  current: string
}>()
</script>

<template>
  <ol class="ur-auth-steps" aria-label="Progress">
    <li
      v-for="(step, index) in steps"
      :key="step.id"
      class="ur-auth-steps__item"
      :class="{
        'ur-auth-steps__item--active': step.id === current,
        'ur-auth-steps__item--done': steps.findIndex((s) => s.id === current) > index,
      }"
    >
      <span class="ur-auth-steps__marker" aria-hidden="true">
        <i v-if="steps.findIndex((s) => s.id === current) > index" class="pi pi-check" />
        <span v-else>{{ index + 1 }}</span>
      </span>
      <span class="ur-auth-steps__label">{{ step.label }}</span>
    </li>
  </ol>
</template>

<style scoped lang="scss">
.ur-auth-steps {
  display: flex;
  gap: 0.5rem;
  margin: 0 0 1.25rem;
  padding: 0;
  list-style: none;
}

.ur-auth-steps__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  text-align: center;
  opacity: 0.55;
  transition: opacity 0.25s ease;
}

.ur-auth-steps__item--active,
.ur-auth-steps__item--done {
  opacity: 1;
}

.ur-auth-steps__marker {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid var(--ur-border);
  background: var(--p-content-background);
  color: var(--p-text-muted-color);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.ur-auth-steps__item--active .ur-auth-steps__marker {
  border-color: var(--p-primary-color);
  background: color-mix(in srgb, var(--p-primary-color) 14%, var(--p-content-background));
  color: var(--p-primary-color);
}

.ur-auth-steps__item--done .ur-auth-steps__marker {
  border-color: var(--p-primary-color);
  background: var(--p-primary-color);
  color: var(--p-primary-contrast-color);
}

.ur-auth-steps__label {
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--p-text-muted-color);
}

.ur-auth-steps__item--active .ur-auth-steps__label {
  color: var(--p-text-color);
}
</style>
