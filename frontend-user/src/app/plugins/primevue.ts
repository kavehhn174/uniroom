import type { App } from 'vue'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Tooltip from 'primevue/tooltip'
import { UniRoomPreset, PRIMEVUE_THEME_OPTIONS } from '@/app/theme/uniroom-preset'

export function setupPrimeVue(app: App) {
  app.use(PrimeVue, {
    theme: {
      preset: UniRoomPreset,
      options: PRIMEVUE_THEME_OPTIONS,
    },
    ripple: true,
  })

  app.use(ToastService)
  app.use(ConfirmationService)
  app.directive('tooltip', Tooltip)
}
