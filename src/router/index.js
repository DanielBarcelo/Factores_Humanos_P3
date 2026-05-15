import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'; // Cambiado ./ por ../
import RecetaRapidaView from '../components/RecetaRapidaView.vue'; // Corregido 'componenents' y ruta

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/receta-rapida',
    name: 'receta-rapida',
    component: RecetaRapidaView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router