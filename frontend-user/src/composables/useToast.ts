import { useToast as usePrimeToast } from 'primevue/usetoast'

export function useAppToast() {
  const toast = usePrimeToast()

  return {
    success(summary: string, detail?: string) {
      toast.add({ severity: 'success', summary, detail, life: 4000 })
    },
    error(summary: string, detail?: string) {
      toast.add({ severity: 'error', summary, detail, life: 6000 })
    },
    info(summary: string, detail?: string) {
      toast.add({ severity: 'info', summary, detail, life: 4000 })
    },
  }
}
