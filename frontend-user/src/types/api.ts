export interface ApiMeta {
  page?: number
  perPage?: number
  total?: number
  totalPages?: number
}

/** @deprecated Use BackendResponse — kept for legacy API modules */
export type ApiResponse<T> = BackendResponse<T>

/** Backend success envelope: { success, statusCode, message, data } */
export interface BackendResponse<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

export interface ApiErrorBody {
  message?: string
  code?: string
  errorKey?: string
  errors?: Record<string, string[]>
}

export interface NormalizedApiError {
  message: string
  code?: string
  fieldErrors?: Record<string, string[]>
  status?: number
}
