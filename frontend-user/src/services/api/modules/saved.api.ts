import { apiClient } from '../client'
import type { BackendResponse } from '@/types/api'

export const savedApi = {
  list() {
    return apiClient.get<BackendResponse<Record<string, unknown>[]>>('/saved-listings')
  },
  save(listingId: string) {
    return apiClient.post<BackendResponse<Record<string, unknown>>>(
      `/saved-listings/${listingId}`,
    )
  },
  unsave(listingId: string) {
    return apiClient.delete(`/saved-listings/${listingId}`)
  },
}
