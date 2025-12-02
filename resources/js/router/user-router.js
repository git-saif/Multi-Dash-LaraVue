import { createRouter, createWebHistory } from 'vue-router'
import RegForm from '../Pages/User/Reg-Form.vue'
import WinnerScreen from '../Pages/User/Winner-Screen.vue'
import LoserScreen from '../Pages/User/Loser-Screen.vue'

const routes = [
  { path: '/', name: 'user.reg', component: RegForm },
  { path: '/winner', name: 'user.winner', component: WinnerScreen },
  { path: '/loser', name: 'user.loser', component: LoserScreen },
]

const router = createRouter({
  history: createWebHistory('/user'),
  routes,
})

export default router
