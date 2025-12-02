import { createRouter, createWebHistory } from 'vue-router'
import Admin from '../Pages/Admin/Admin.vue'
import Participent from '../Pages/Admin/Participent.vue'
import CountDown from '../Pages/Admin/CountDown.vue'

const routes = [
  { path: '/', name: 'admin.home', component: Admin },
  { path: '/participants', name: 'admin.participants', component: Participent },
  { path: '/countdown', name: 'admin.countdown', component: CountDown },
]

const router = createRouter({
  history: createWebHistory('/admin'),
  routes,
})

export default router
