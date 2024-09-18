import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/pc',
      name: 'pc',
      component: () => import('../views/PC.vue')
    }
  ]
})

export default router
