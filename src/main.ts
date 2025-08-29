import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes/routes'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'
import { useCartStore } from './stores/cart'

const pinnia = createPinia()

createApp(App).use(router).use(pinnia).mount('#app')
const cart = useCartStore()
cart.loadFromStorage()
const auth = useAuthStore()
auth.loadFromStorage()