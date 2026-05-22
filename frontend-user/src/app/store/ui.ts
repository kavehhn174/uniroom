import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { usePreferredDark, useStorage } from '@vueuse/core'

export type ThemeMode = 'light' | 'dark' | 'system'

const THEME_CLASS = 'uniroom-dark'
const STORAGE_KEY = 'uniroom_theme_mode'

export const useUiStore = defineStore('ui', () => {
  const themeMode = useStorage<ThemeMode>(STORAGE_KEY, 'system')
  const mobileNavOpen = ref(false)
  const filterDrawerOpen = ref(false)

  const systemDark = usePreferredDark()

  function applyTheme() {
    const root = document.documentElement
    const isDark =
      themeMode.value === 'dark' ||
      (themeMode.value === 'system' && systemDark.value)
    root.classList.toggle(THEME_CLASS, isDark)
  }

  watch([themeMode, systemDark], applyTheme, { immediate: true })

  function setThemeMode(mode: ThemeMode) {
    themeMode.value = mode
    applyTheme()
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains(THEME_CLASS)
    setThemeMode(isDark ? 'light' : 'dark')
  }

  return {
    themeMode,
    mobileNavOpen,
    filterDrawerOpen,
    setThemeMode,
    toggleTheme,
    applyTheme,
  }
})
