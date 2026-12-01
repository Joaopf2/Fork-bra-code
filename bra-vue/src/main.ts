import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'primeicons/primeicons.css'
import '@/assets/main.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia()) // antes do router: os guards usam a store de sessão
app.use(router)
app.mount('#app')
