import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from './views/DashboardView.vue'
import CriteriaView from './views/CriteriaView.vue'
import AlternativeView from './views/AlternativeView.vue'
import ScoreView from './views/ScoreView.vue'
import CalculationView from './views/CalculationView.vue'
import RankingView from './views/RankingView.vue'
import ProfileView from './views/ProfileView.vue'
import LoginView from './views/LoginView.vue'

const routes = [
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/', name: 'Dashboard', component: DashboardView },
  { path: '/kriteria', name: 'Criteria', component: CriteriaView },
  { path: '/alternatif', name: 'Alternative', component: AlternativeView },
  { path: '/penilaian', name: 'Score', component: ScoreView },
  { path: '/perhitungan', name: 'Calculation', component: CalculationView },
  { path: '/ranking', name: 'Ranking', component: RankingView },
  { path: '/profile', name: 'Profile', component: ProfileView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const publicPages = ['/login']
  const authRequired = !publicPages.includes(to.path)
  const loggedIn = localStorage.getItem('spk_user')

  if (authRequired && !loggedIn) {
    return next('/login')
  }

  if (to.path === '/login' && loggedIn) {
    return next('/')
  }

  next()
})

export default router
