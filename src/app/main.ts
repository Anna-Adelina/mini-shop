import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/style.css'
import App from './App.vue'
import { router } from './router'
import { pinia } from './providers/pinia'

createApp(App).use(pinia).use(router).mount('#app')