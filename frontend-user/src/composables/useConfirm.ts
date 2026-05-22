import { useConfirm } from 'primevue/useconfirm'

export function useAppConfirm() {
  const confirm = useConfirm()

  function confirmDelete(message: string, onAccept: () => void) {
    confirm.require({
      message,
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      rejectLabel: 'Cancel',
      acceptLabel: 'Delete',
      acceptClass: 'p-button-danger',
      accept: onAccept,
    })
  }

  return { confirm, confirmDelete }
}
