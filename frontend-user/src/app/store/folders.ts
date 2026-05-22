import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { foldersApi } from '@/services/api'
import { LIMITS } from '@/constants/limits'
import type { SavedFolder } from '@/types/saved'

export const useFoldersStore = defineStore('folders', () => {
  const items = ref<SavedFolder[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const canCreateMore = computed(() => items.value.length < LIMITS.MAX_SAVED_FOLDERS)

  async function fetchFolders() {
    loading.value = true
    error.value = null
    try {
      const { data } = await foldersApi.list()
      items.value = data.data
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load folders'
    } finally {
      loading.value = false
    }
  }

  async function createFolder(name: string) {
    if (!canCreateMore.value) {
      throw new Error(`You can create up to ${LIMITS.MAX_SAVED_FOLDERS} folders.`)
    }
    const { data } = await foldersApi.create(name)
    items.value.push(data.data)
    return data.data
  }

  return { items, loading, error, canCreateMore, fetchFolders, createFolder }
})
