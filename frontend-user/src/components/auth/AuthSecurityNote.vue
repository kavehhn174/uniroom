<template>
  <p class="ur-auth-security">
    <i class="pi pi-shield" aria-hidden="true" />
    <span>
      <slot />
    </span>
  </p>
</template>

<style scoped lang="scss">
.ur-auth-security {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 0;
  padding: 0.65rem 0.75rem;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--p-text-muted-color);
  background: color-mix(in srgb, var(--p-primary-color) 6%, var(--p-content-background));
  border: 1px solid var(--ur-border);
  border-radius: var(--ur-radius-md, 0.5rem);

  .pi {
    margin-top: 0.1rem;
    color: var(--p-primary-color);
    flex-shrink: 0;
  }
}
</style>
