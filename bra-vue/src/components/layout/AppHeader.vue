<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSessaoStore } from '@/stores/sessao'

const sessao = useSessaoStore()
const router = useRouter()

async function sair() {
  sessao.encerrar()
  await router.push({ name: 'login' })
}
</script>

<template>
  <header class="bra-topbar">
    <RouterLink to="/" class="bra-brand">
      <span class="bra-brand-badge">BRA</span>
      <span>Brasileirão Analyst</span>
    </RouterLink>

    <nav class="bra-nav" aria-label="Navegação principal">
      <template v-if="sessao.logado">
        <RouterLink to="/atletas" class="bra-nav-link" exact-active-class="active">Estatísticas Individuais</RouterLink>
        <RouterLink to="/comparador" class="bra-nav-link" exact-active-class="active">Comparador de Times</RouterLink>
      </template>

      <RouterLink to="/cadastro" class="bra-nav-link" exact-active-class="active">
        {{ sessao.logado ? 'Meu Cadastro' : 'Criar Conta' }}
      </RouterLink>

      <RouterLink v-if="!sessao.logado" to="/login" class="bra-nav-link" exact-active-class="active">Entrar</RouterLink>

      <button v-else type="button" class="bra-nav-link" @click="sair">Sair ({{ sessao.torcedor?.nome }})</button>
    </nav>
  </header>
</template>
