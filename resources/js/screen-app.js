import { createApp } from 'vue'
import ScreenApp from './Apps/ScreenApp.vue'
import screenRouter from './router/screen-router.js'

createApp(ScreenApp).use(screenRouter).mount('#screen-app')
