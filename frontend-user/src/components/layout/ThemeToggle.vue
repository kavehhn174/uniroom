<script setup lang="ts">
import Button from 'primevue/button'
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { themeMode, toggleTheme } = useTheme()

const isDark = computed(() => {
  if (themeMode.value === 'dark') return true
  if (themeMode.value === 'light') return false
  return document.documentElement.classList.contains('uniroom-dark')
})
</script>

<template>
  <Button
    :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
    text
    rounded
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="toggleTheme"
  />
</template>
