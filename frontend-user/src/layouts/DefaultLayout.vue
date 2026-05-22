<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import MobileNav from '@/components/layout/MobileNav.vue'
import RouterViewTransition from '@/components/common/RouterViewTransition.vue'
</script>

<template>
  <div class="ur-layout ur-layout--default">
    <AppHeader />
    <main class="ur-layout__main">
      <RouterView v-slot="{ Component, route }">
        <RouterViewTransition :Component="Component" :route="route" />
      </RouterView>
    </main>
    <AppFooter />
    <MobileNav />
  </div>
</template>

<style scoped lang="scss">
.ur-layout__main {
  min-height: calc(100dvh - var(--ur-header-height));
}
</style>
