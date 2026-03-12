import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/homePage/HomePage.vue'
import LoginForm from '../components/login/LoginForm.vue'
import Dashboard from '../views/dashboard/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginForm
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true } 
  },
  {
    path: '/',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router