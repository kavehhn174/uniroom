import type { BackendResponse } from '@/types/api'

/** Read `data` from the backend success envelope. */
export function unwrapApiData<T>(response: { data: BackendResponse<T> }): T {
  return response.data.data
}
