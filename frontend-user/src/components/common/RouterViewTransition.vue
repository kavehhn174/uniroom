<script setup lang="ts">
import type { RouteLocationNormalizedLoaded } from 'vue-router'

defineProps<{
  route: RouteLocationNormalizedLoaded
  Component: object | null
}>()

function transitionName(route: RouteLocationNormalizedLoaded) {
  if (route.meta.transition === 'auth') return 'ur-page-auth'
  if (route.meta.transition === 'fade') return 'ur-page-fade'
  return 'ur-page'
}
</script>

<template>
  <Transition :name="transitionName(route)" mode="out-in">
    <component :is="Component" :key="route.path" class="ur-page-view" />
  </Transition>
</template>
