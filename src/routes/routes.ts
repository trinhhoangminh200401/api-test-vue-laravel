// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Import component pages
import Home from '../pages/Home.vue'
import Checkout from '../pages/Checkout.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import History from '../pages/History.vue'
import Profile from '../pages/Profile.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { requiresAuth: true }, 
  },
  {
     path: '/history',
    name: 'History',
    component: History,
    meta: { requiresAuth: true }, 
  },
    {
     path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }, 
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guestOnly: true }, 
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { guestOnly: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('accessToken') 

  if (to.meta.requiresAuth && !isAuthenticated) {
    alert('Please log in to access this page.')
    next({ name: 'Login' })
  } else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
