<script setup lang="ts">
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import RouterViewTransition from '@/components/common/RouterViewTransition.vue'
</script>

<template>
  <div class="ur-layout ur-layout--auth">
    <header class="ur-auth-header ur-container">
      <RouterLink to="/" class="ur-auth-logo">
        <span class="ur-auth-logo__mark">U</span>
        UniRoom
      </RouterLink>
      <ThemeToggle />
    </header>
    <main class="ur-auth-main ur-container">
      <RouterView v-slot="{ Component, route }">
        <RouterViewTransition :Component="Component" :route="route" />
      </RouterView>
    </main>
    <footer class="ur-auth-footer ur-container">
      <p class="ur-auth-footer__tagline">Trusted student housing · University of Bologna</p>
      <p class="ur-auth-footer__legal">Secure sign-in · Encrypted sessions · GDPR-conscious design</p>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.ur-layout--auth {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--ur-auth-gradient);
}

.ur-auth-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--ur-header-height);
}

.ur-auth-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.125rem;
  color: var(--ur-ink);
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
}

.ur-auth-logo__mark {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--ur-radius-md);
  background: var(--p-primary-color);
  color: var(--p-primary-contrast-color);
  font-family: var(--ur-font-display);
  font-size: 1rem;
}

.ur-auth-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding-block: 2rem;

  :deep(.ur-page-view) {
    display: flex;
    justify-content: center;
    width: 100%;
  }
}

.ur-auth-footer {
  padding-block: 1.25rem;
  text-align: center;

  p {
    margin: 0;
    font-size: 0.8125rem;
    color: var(--ur-ink-muted);
  }
}

.ur-auth-footer__tagline {
  font-weight: 500;
}

.ur-auth-footer__legal {
  margin-top: 0.35rem !important;
  font-size: 0.75rem !important;
  opacity: 0.85;
}
</style>
