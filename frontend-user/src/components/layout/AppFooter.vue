<script setup lang="ts">
import Button from 'primevue/button'
import { DONATION_URL } from '@/constants/links'
import { ROUTE_NAMES } from '@/constants/routes'
</script>

<template>
  <footer class="ur-footer">
    <div class="ur-container ur-footer__inner">
      <div class="ur-footer__brand">
        <p class="ur-text-muted">
          UniRoom — housing for University of Bologna students in Bologna & nearby.
        </p>
        <nav class="ur-footer__links">
          <RouterLink :to="{ name: ROUTE_NAMES.BROWSE }">Browse</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.REGISTER }">Sign up</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.TERMS }">Terms</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.PRIVACY }">Privacy</RouterLink>
        </nav>
      </div>

      <div class="ur-footer__support">
        <p class="ur-footer__support-text">
          <em>
            Uniroom is a 100% free student project. If you found a room and want to help cover server
            costs, you can buy me a coffee!
          </em>
        </p>
        <Button
          label="Buy me a Coffee"
          icon="pi pi-heart"
          severity="help"
          as="a"
          :href="DONATION_URL"
          target="_blank"
          rel="noopener noreferrer"
        />
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.ur-footer {
  margin-top: auto;
  padding: 2rem 0;
  border-top: 1px solid var(--p-content-border-color);
}

.ur-footer__inner {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: space-between;
  align-items: flex-start;
}

.ur-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 0.5rem;
}

.ur-footer__support {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  max-width: 22rem;
}

.ur-footer__support-text {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--ur-ink-muted);
}
</style>
