import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import router from '@/app/router'
import { setupGuards } from '@/app/guards'
import { setupPrimeVue } from '@/app/plugins/primevue'
import { useAuthStore } from '@/app/store/auth'
import '@/assets/styles/index.scss'
import 'primeicons/primeicons.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
setupPrimeVue(app)
setupGuards(router)

const authStore = useAuthStore(pinia)
authStore.hydrate()

app.mount('#app')
