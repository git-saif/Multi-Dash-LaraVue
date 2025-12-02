import { createRouter, createWebHistory } from 'vue-router'
import QrCode from '../Pages/Screen/QrCode.vue'
import CountDown from '../Pages/Screen/CountDown.vue'
import WinnerList from '../Pages/Screen/WinnerList.vue'

const routes = [
  { path: '/', name: 'screen.qr', component: QrCode },
  { path: '/countdown', name: 'screen.countdown', component: CountDown },
  { path: '/winners', name: 'screen.winners', component: WinnerList },
]

const router = createRouter({
  history: createWebHistory('/screen'),  // base URL দেওয়া উচিত
  routes,
})

export default router
