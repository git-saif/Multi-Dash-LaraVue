import { createApp } from 'vue'
import UserApp from './Apps/UserApp.vue'
import userRouter from './router/user-router.js'

createApp(UserApp).use(userRouter).mount('#user-app')
