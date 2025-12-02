import { createApp } from 'vue'
import AdminsApp from './Apps/AdminsApp.vue'   // <-- filename ঠিক করা
import adminRouter from './router/admin-router.js'

createApp(AdminsApp).use(adminRouter).mount('#admin-app')
