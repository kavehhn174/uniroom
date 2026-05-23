<template>
  <div class="ur-safety-banner" role="alert">
    <span class="ur-safety-banner__icon" aria-hidden="true">⚠️</span>
    <p class="ur-safety-banner__text">
      <strong>SAFETY WARNING:</strong>
      Never wire money or pay a security deposit via bank transfer before viewing the apartment in person
      and verifying the landlord's identity. Uniroom does not verify these listings.
    </p>
  </div>
</template>

<style scoped lang="scss">
.ur-safety-banner {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  margin-bottom: 1.25rem;
  border-radius: var(--ur-radius-md);
  border: 1px solid color-mix(in srgb, var(--p-amber-500) 55%, transparent);
  background: color-mix(in srgb, var(--p-amber-100) 85%, var(--p-surface-0));
  color: var(--p-amber-950, #451a03);
}

.ur-safety-banner__icon {
  flex-shrink: 0;
  font-size: 1.25rem;
  line-height: 1.4;
}

.ur-safety-banner__text {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.45;

  strong {
    font-weight: 700;
  }
}

:root.dark .ur-safety-banner,
html.dark .ur-safety-banner {
  background: color-mix(in srgb, var(--p-amber-900) 35%, var(--p-surface-900));
  border-color: color-mix(in srgb, var(--p-amber-500) 40%, transparent);
  color: var(--p-amber-100, #fef3c7);
}
</style>
