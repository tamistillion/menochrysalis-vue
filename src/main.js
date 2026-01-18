import { createApp } from 'vue'
import router from './router.js'
import App from './app.vue'
import './style/index.css'

createApp(App).use(router).mount('#app')