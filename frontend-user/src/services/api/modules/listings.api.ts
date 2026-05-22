import { apiClient } from '../client'
import type { BackendResponse } from '@/types/api'
import type { ListingFacets, ListingFilters, ListingFormPayload } from '@/types/listing'

export interface ListingsPagePayload {
  data: Record<string, unknown>[]
  page: number
  limit: number
  total: number
  facets?: ListingFacets
}

export const listingsApi = {
  list(params: ListingFilters) {
    return apiClient.get<BackendResponse<ListingsPagePayload>>('/listings', { params })
  },
  getById(id: string) {
    return apiClient.get<BackendResponse<Record<string, unknown>>>(`/listings/${id}`)
  },
  mine() {
    return apiClient.get<BackendResponse<Record<string, unknown>[]>>('/listings/user/my-listings')
  },
  create(payload: ListingFormPayload) {
    return apiClient.post<BackendResponse<Record<string, unknown>>>(
      '/listings/user/create',
      payload,
    )
  },
  update(id: string, payload: Partial<ListingFormPayload>) {
    return apiClient.patch<BackendResponse<Record<string, unknown>>>(
      `/listings/user/${id}`,
      payload,
    )
  },
  remove(id: string) {
    return apiClient.delete(`/listings/user/${id}`)
  },
}
