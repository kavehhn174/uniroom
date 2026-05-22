import { apiClient } from '../client'
import type { ApiResponse } from '@/types/api'
import type { SavedFolder } from '@/types/saved'

export const foldersApi = {
  list() {
    return apiClient.get<ApiResponse<SavedFolder[]>>('/folders')
  },
  create(name: string) {
    return apiClient.post<ApiResponse<SavedFolder>>('/folders', { name })
  },
  update(id: string, name: string) {
    return apiClient.patch<ApiResponse<SavedFolder>>(`/folders/${id}`, { name })
  },
  remove(id: string) {
    return apiClient.delete(`/folders/${id}`)
  },
}
