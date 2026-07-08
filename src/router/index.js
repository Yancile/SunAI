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
    path: '/efficiency/todo',
    name: 'efficiency-todo',
    component: () => import('../views/TodoView.vue')
  },
  {
    path: '/efficiency/goals',
    name: 'efficiency-goals',
    component: () => import('../views/GoalsView.vue')
  },
  {
    path: '/efficiency/memo',
    name: 'efficiency-memo',
    component: () => import('../views/MemoView.vue')
  },
  {
    path: '/efficiency/schedule',
    name: 'efficiency-schedule',
    component: () => import('../views/ScheduleView.vue')
  },
  {
    path: '/efficiency/diary',
    name: 'efficiency-diary',
    component: () => import('../views/DiaryView.vue')
  },
  {
    path: '/efficiency/notes',
    name: 'efficiency-notes',
    component: () => import('../views/NotesView.vue')
  },
  {
    path: '/efficiency/bookmarks',
    name: 'efficiency-bookmarks',
    component: () => import('../views/BookmarksView.vue')
  },
  {
    path: '/efficiency/pomodoro',
    name: 'efficiency-pomodoro',
    component: () => import('../views/PomodoroView.vue')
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
