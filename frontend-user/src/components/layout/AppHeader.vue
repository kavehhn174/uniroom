<script setup lang="ts">
import Menubar from 'primevue/menubar'
import Button from 'primevue/button'
import Menu from 'primevue/menu'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import ThemeToggle from './ThemeToggle.vue'
import { ROUTE_NAMES } from '@/constants/routes'

withDefaults(defineProps<{ variant?: 'public' | 'app' }>(), { variant: 'public' })

const router = useRouter()
const { isAuthenticated, user, logout } = useAuth()
const userMenu = ref()

const items = computed(() => [
  { label: 'Browse', command: () => router.push({ name: ROUTE_NAMES.BROWSE }) },
  ...(isAuthenticated.value
    ? [
        { label: 'Dashboard', command: () => router.push({ name: ROUTE_NAMES.DASHBOARD }) },
        { label: 'Saved', command: () => router.push({ name: ROUTE_NAMES.SAVED }) },
      ]
    : []),
])

const userMenuItems = computed(() => [
  {
    label: user.value?.displayName ?? user.value?.email ?? 'Account',
    items: [
      { label: 'Dashboard', icon: 'pi pi-th-large', command: () => router.push({ name: ROUTE_NAMES.DASHBOARD }) },
      { label: 'My listings', icon: 'pi pi-list', command: () => router.push({ name: ROUTE_NAMES.MY_LISTINGS }) },
      { label: 'Sign out', icon: 'pi pi-sign-out', command: () => onLogout() },
    ],
  },
])

async function onLogout() {
  await logout()
  await router.push({ name: ROUTE_NAMES.HOME })
}
</script>

<template>
  <header class="ur-header">
    <Menubar :model="items" class="ur-container ur-header__bar">
      <template #start>
        <RouterLink to="/" class="ur-header__brand">
          <span class="ur-header__mark">U</span>
          UniRoom
        </RouterLink>
      </template>
      <template #end>
        <div class="ur-header__actions">
          <ThemeToggle />
          <template v-if="!isAuthenticated">
            <Button label="Log in" text size="small" as="router-link" :to="{ name: ROUTE_NAMES.LOGIN }" />
            <Button label="Sign up" size="small" as="router-link" :to="{ name: ROUTE_NAMES.REGISTER }" />
            <Button
              label="Browse"
              icon="pi pi-search"
              size="small"
              severity="secondary"
              outlined
              as="router-link"
              :to="{ name: ROUTE_NAMES.BROWSE }"
            />
          </template>
          <template v-else>
            <Button
              label="Post listing"
              icon="pi pi-plus"
              size="small"
              as="router-link"
              :to="{ name: ROUTE_NAMES.CREATE_LISTING }"
            />
            <Button
              icon="pi pi-user"
              rounded
              text
              aria-label="Account menu"
              @click="userMenu?.toggle($event)"
            />
            <Menu ref="userMenu" :model="userMenuItems" popup />
          </template>
        </div>
      </template>
    </Menubar>
  </header>
</template>

<style scoped lang="scss">
.ur-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ur-surface-elevated);
  border-bottom: 1px solid var(--ur-border);
}

.ur-header__bar {
  border: none;
  border-radius: 0;
  background: transparent;
}

.ur-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  margin-right: 1rem;
  color: var(--ur-ink);
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
}

.ur-header__mark {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: var(--ur-radius-sm);
  background: var(--p-primary-color);
  color: var(--p-primary-contrast-color);
  font-family: var(--ur-font-display);
  font-size: 0.875rem;
}

.ur-header__actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}
</style>
