import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'workspace',
    component: () => import('../views/Workspace.vue')
  },
  {
    path: '/manual',
    name: 'manual',
    component: () => import('../views/Manual.vue')
  },
  {
    path: '/efficiency',
    name: 'efficiency',
    component: () => import('../views/Efficiency.vue')
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('../views/Settings.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
