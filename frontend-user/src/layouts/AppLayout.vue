<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import MobileNav from '@/components/layout/MobileNav.vue'
import RouterViewTransition from '@/components/common/RouterViewTransition.vue'
import { ROUTE_NAMES } from '@/constants/routes'
</script>

<template>
  <div class="ur-layout ur-layout--app">
    <AppHeader variant="app" />
    <div class="ur-app-shell ur-container">
      <aside class="ur-app-sidebar">
        <nav class="ur-app-nav">
          <RouterLink :to="{ name: ROUTE_NAMES.DASHBOARD }">Dashboard</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.MY_LISTINGS }">My listings</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.CREATE_LISTING }">Post listing</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.SAVED }">Saved</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.FOLDERS }">Folders</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.PROFILE_SETTINGS }">Profile</RouterLink>
          <RouterLink :to="{ name: ROUTE_NAMES.ACCOUNT_SETTINGS }">Account</RouterLink>
        </nav>
      </aside>
      <main class="ur-app-main ur-page">
        <RouterView v-slot="{ Component, route }">
          <RouterViewTransition :Component="Component" :route="route" />
        </RouterView>
      </main>
    </div>
    <MobileNav variant="app" />
  </div>
</template>

<style scoped lang="scss">
.ur-app-shell {
  display: grid;
  gap: 2rem;
  padding-block: 1.5rem;
}

@media (min-width: 64rem) {
  .ur-app-shell {
    grid-template-columns: 14rem 1fr;
  }
}

.ur-app-nav {
  display: none;
  flex-direction: column;
  gap: 0.5rem;
}

@media (min-width: 64rem) {
  .ur-app-nav {
    display: flex;
  }
}

.ur-app-nav a.router-link-active {
  color: var(--p-primary-600);
  font-weight: 600;
}
</style>
