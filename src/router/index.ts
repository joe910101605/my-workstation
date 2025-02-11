import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    // {
    //   path: '/',
    //   name: 'electron home',
    //   component: () => import('../views/electron/Home.vue')
    // },
    {
      path: '/',
      name: 'pc1',
      component: () => import('../views/PC.vue')
    },
    {
      path: '/pc',
      name: 'pc',
      component: () => import('../views/PC.vue')
    },
    {
      path: '/test',
      name: 'test',
      component: () => import('../views/Test.vue')
    }
  ]
})

export default router
