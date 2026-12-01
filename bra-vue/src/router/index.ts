import { createRouter, createWebHistory } from 'vue-router'
import { useSessaoStore } from '@/stores/sessao'

declare module 'vue-router' {
  interface RouteMeta {
    requerLogin?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // equivale ao index.xhtml → LoginBean.redirecionarInicial
    { path: '/', name: 'inicio', redirect: () => (useSessaoStore().logado ? '/atletas' : '/login') },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },
    { path: '/cadastro', name: 'cadastro', component: () => import('@/views/CadastroView.vue') },
    { path: '/atletas', name: 'atletas', component: () => import('@/views/AtletasView.vue'), meta: { requerLogin: true } },
    {
      path: '/comparador',
      name: 'comparador',
      component: () => import('@/views/ComparadorView.vue'),
      meta: { requerLogin: true },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

// equivale ao SessaoFilter (/atletas.xhtml e /comparador.xhtml exigem login)
router.beforeEach((to) => {
  if (to.meta.requerLogin && !useSessaoStore().logado) return { name: 'login' }
})

export default router
