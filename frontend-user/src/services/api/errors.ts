import type { AxiosError } from 'axios'
import type { ApiErrorBody, NormalizedApiError } from '@/types/api'

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (!isAxiosError(error)) {
    return { message: 'Something went wrong. Please try again.' }
  }

  const status = error.response?.status
  const body = error.response?.data as ApiErrorBody | undefined

  if (!error.response) {
    const isNetwork =
      error.code === 'ERR_NETWORK' ||
      error.message === 'Network Error' ||
      error.message.toLowerCase().includes('network')
    return {
      message: isNetwork
        ? 'Cannot reach the API. Ensure the backend is running on port 5000 and the dev proxy is enabled.'
        : (error.message ?? 'Request failed'),
      status,
    }
  }

  return {
    message: body?.message ?? error.message ?? 'Request failed',
    code: body?.code,
    fieldErrors: body?.errors,
    status,
  }
}

function isAxiosError(error: unknown): error is AxiosError {
  return typeof error === 'object' && error !== null && 'isAxiosError' in error
}
