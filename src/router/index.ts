import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter(
    {
      history: createWebHashHistory(import.meta.env.BASE_URL),
      routes: [
        {
          path: '/',
          name: 'home',
          component: () => import('../views/Workstation.vue')
        },
        {
          path: '/workstation',
          name: 'workstation',
          component: () => import('../views/Workstation.vue')
        },
        {
          path: '/test',
          name: 'test',
          component: () => import('../views/Test.vue')
        }
      ]
    })

export default router
