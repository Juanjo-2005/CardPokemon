import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/map',
      name: 'map',
      component: () => import('../views/MapView.vue'),
    },
    {
      path: '/zone/:id',
      name: 'zone',
      component: () => import('../views/ZoneLobby.vue'),
    },
    {
      path: '/missions',
      name: 'missions',
      component: () => import('../views/MissionsView.vue'),
    },
    {
      path: '/pvp',
      name: 'pvp',
      component: () => import('../views/PvpView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
