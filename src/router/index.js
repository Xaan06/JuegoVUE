import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: () => import('../views/HomeView.vue') },
    { path: '/concurso', name: 'concurso', component: () => import('../views/ContestView.vue') },
    { path: '/ranking', name: 'ranking', component: () => import('../views/RankingView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
