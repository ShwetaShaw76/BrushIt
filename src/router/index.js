import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '@/Homepage.vue'

const routes = [
  {path:'/',component:Homepage}
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
