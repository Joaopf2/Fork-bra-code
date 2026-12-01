<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '@/components/ui/BaseCard.vue'
import FormMessages from '@/components/ui/FormMessages.vue'
import PasswordInput from '@/components/ui/PasswordInput.vue'
import { useTituloPagina } from '@/composables/useTituloPagina'
import { useToast } from '@/composables/useToast'
import { autenticar } from '@/services/torcedores'
import { useSessaoStore } from '@/stores/sessao'
import type { MensagemForm } from '@/types'

useTituloPagina(() => 'Login – BRA Brasileirão Analyst')

const router = useRouter()
const sessao = useSessaoStore()
const toast = useToast()

const form = reactive({ email: '', senha: '' })
const invalidos = reactive({ email: false, senha: false })
const mensagens = ref<MensagemForm[]>([])
const enviando = ref(false)

function validar(): boolean {
  invalidos.email = !form.email.trim()
  invalidos.senha = !form.senha
  mensagens.value = []
  if (invalidos.email) mensagens.value.push({ severidade: 'error', resumo: 'Informe seu e-mail.' })
  if (invalidos.senha) mensagens.value.push({ severidade: 'error', resumo: 'Informe sua senha.' })
  return mensagens.value.length === 0
}

async function entrar() {
  if (!validar()) return
  enviando.value = true
  try {
    const torcedor = await autenticar(form.email.trim(), form.senha)
    if (torcedor) {
      sessao.iniciar(torcedor)
      form.senha = ''
      await router.push({ name: 'atletas' })
    } else {
      toast.error('Falha no login', 'E-mail ou senha inválidos.')
    }
  } catch (e) {
    toast.error('Erro de conexão', e instanceof Error ? e.message : undefined)
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <div class="bra-grid">
    <div class="col-12 md-6 md-off-3">
      <BaseCard>
        <h2 class="bra-card-heading">Acesso do Torcedor</h2>
        <p class="bra-card-lead">
          Entre com seu e-mail e senha para consultar estatísticas e comparar clubes da Série A.
        </p>

        <form novalidate @submit.prevent="entrar">
          <FormMessages v-model="mensagens" />

          <div class="bra-field">
            <label for="email">E-mail</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              :class="['bra-input', { 'is-invalid': invalidos.email }]"
              placeholder="torcedor@exemplo.com"
              autocomplete="username"
            />
          </div>

          <div class="bra-field bra-field--grande">
            <label for="senha">Senha</label>
            <PasswordInput id="senha" v-model="form.senha" :invalido="invalidos.senha" />
          </div>

          <button type="submit" class="bra-btn bra-btn--primary bra-btn--block" :disabled="enviando">
            <i class="pi pi-sign-in" aria-hidden="true" />
            <span>Entrar</span>
          </button>

          <hr class="bra-divider" />

          <p class="bra-centro">
            Ainda não possui conta?
            <RouterLink to="/cadastro" class="bra-link-forte">Cadastre-se gratuitamente</RouterLink>
          </p>
        </form>
      </BaseCard>
    </div>
  </div>
</template>
