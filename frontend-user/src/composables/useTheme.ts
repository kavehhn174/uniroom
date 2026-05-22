import { storeToRefs } from 'pinia'
import { useUiStore } from '@/app/store/ui'

export function useTheme() {
  const ui = useUiStore()
  const { themeMode } = storeToRefs(ui)

  return {
    themeMode,
    setThemeMode: ui.setThemeMode,
    toggleTheme: ui.toggleTheme,
  }
}
