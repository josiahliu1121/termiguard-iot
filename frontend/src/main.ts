import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { i18nPlugin } from '@/i18n'
import { initTheme } from '@/composables/useTheme'
import './style.css'

initTheme()

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(i18nPlugin)

app.mount('#app')
