import { computed, ref } from 'vue'

export function usePagination(initialPage = 1, perPage = 12) {
  const page = ref(initialPage)
  const pageSize = ref(perPage)

  const offset = computed(() => (page.value - 1) * pageSize.value)

  function setPage(next: number) {
    page.value = Math.max(1, next)
  }

  function reset() {
    page.value = 1
  }

  return { page, pageSize, offset, setPage, reset }
}
