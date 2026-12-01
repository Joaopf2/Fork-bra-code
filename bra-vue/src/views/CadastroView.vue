<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'
import FormMessages from '@/components/ui/FormMessages.vue'
import PasswordInput from '@/components/ui/PasswordInput.vue'
import { useTituloPagina } from '@/composables/useTituloPagina'
import { useToast } from '@/composables/useToast'
import { atualizar, cadastrar, excluir } from '@/services/torcedores'
import { useClubesStore } from '@/stores/clubes'
import { useSessaoStore } from '@/stores/sessao'
import type { MensagemForm } from '@/types'

const router = useRouter()
const sessao = useSessaoStore()
const clubes = useClubesStore()
const toast = useToast()

// logado = edição do próprio cadastro; deslogado = criação de conta (como no CadastroBean)
const modoEdicao = sessao.logado

useTituloPagina(() => `${modoEdicao ? 'Meu Cadastro' : 'Criar Conta'} – BRA`)

const form = reactive({
  nome: sessao.torcedor?.nome ?? '',
  email: sessao.torcedor?.email ?? '',
  clubeCoracaoId: (sessao.torcedor?.clubeCoracaoId ?? null) as number | null,
  senha: '',
  confirmarSenha: '',
})
const invalidos = reactive({ nome: false, email: false, clube: false })
const mensagens = ref<MensagemForm[]>([])
const salvando = ref(false)
const confirmandoExclusao = ref(false)

onMounted(async () => {
  try {
    await clubes.carregar()
  } catch {
    toast.error('Erro', 'Não foi possível carregar os clubes da Série A.')
  }
})

function validar(): boolean {
  invalidos.nome = !form.nome.trim()
  invalidos.email = !form.email.trim()
  invalidos.clube = form.clubeCoracaoId == null
  mensagens.value = []
  if (invalidos.nome) mensagens.value.push({ severidade: 'error', resumo: 'Informe seu nome.' })
  if (invalidos.email) mensagens.value.push({ severidade: 'error', resumo: 'Informe seu e-mail.' })
  if (invalidos.clube) mensagens.value.push({ severidade: 'error', resumo: 'Selecione seu clube do coração.' })
  return mensagens.value.length === 0
}

async function salvar() {
  if (!validar()) return

  if (form.senha.trim()) {
    if (form.senha !== form.confirmarSenha) {
      toast.warn('Senhas divergentes', 'A senha e a confirmação de senha devem ser iguais.')
      return
    }
  } else if (!modoEdicao) {
    toast.warn('Senha obrigatória', 'Informe uma senha para criar sua conta.')
    return
  }

  salvando.value = true
  try {
    const base = { nome: form.nome.trim(), email: form.email.trim(), clubeCoracaoId: form.clubeCoracaoId }
    if (modoEdicao && sessao.torcedor) {
      const atualizado = await atualizar(sessao.torcedor.id, {
        ...base,
        ...(form.senha.trim() ? { novaSenha: form.senha } : {}),
      })
      sessao.iniciar(atualizado)
      form.senha = ''
      form.confirmarSenha = ''
      toast.info('Dados atualizados', 'Seu cadastro foi atualizado com sucesso.')
    } else {
      // após o cadastro o torcedor já entra autenticado
      sessao.iniciar(await cadastrar({ ...base, senha: form.senha }))
      await router.push({ name: 'atletas' })
    }
  } catch (e) {
    toast.error('Erro ao salvar', e instanceof Error ? e.message : undefined)
  } finally {
    salvando.value = false
  }
}

async function excluirConta() {
  if (!sessao.torcedor) return
  try {
    await excluir(sessao.torcedor.id)
    sessao.encerrar()
    await router.push({ name: 'login' })
  } catch (e) {
    toast.error('Erro ao excluir conta', e instanceof Error ? e.message : undefined)
  }
}
</script>

<template>
  <div class="bra-grid">
    <div class="col-12 md-8 md-off-2">
      <BaseCard>
        <h2 class="bra-card-heading">
          {{ modoEdicao ? 'Manter Cadastro do Torcedor' : 'Criar Conta de Torcedor' }}
        </h2>
        <p class="bra-card-lead">
          {{
            modoEdicao
              ? 'Atualize seus dados cadastrais, altere seu clube do coração ou exclua sua conta.'
              : 'Preencha os campos abaixo para acompanhar os atletas e clubes do Brasileirão Série A.'
          }}
        </p>

        <form novalidate @submit.prevent="salvar">
          <FormMessages v-model="mensagens" />

          <div class="bra-field">
            <label for="nome">Nome Completo</label>
            <input id="nome" v-model="form.nome" type="text" :class="['bra-input', { 'is-invalid': invalidos.nome }]" autocomplete="name" />
          </div>

          <div class="bra-field">
            <label for="email">E-mail</label>
            <input id="email" v-model="form.email" type="email" :class="['bra-input', { 'is-invalid': invalidos.email }]" autocomplete="email" />
          </div>

          <div class="bra-field">
            <label for="clube">Clube do Coração</label>
            <BaseSelect
              id="clube"
              v-model="form.clubeCoracaoId"
              :opcoes="clubes.opcoes"
              placeholder="Selecione um clube da Série A..."
              :invalido="invalidos.clube"
              filtro
            />
          </div>

          <div class="bra-grid">
            <div class="col-12 md-6">
              <label for="senha">{{ modoEdicao ? 'Nova Senha (opcional)' : 'Senha' }}</label>
              <PasswordInput id="senha" v-model="form.senha" feedback autocomplete="new-password" />
            </div>
            <div class="col-12 md-6">
              <label for="confirmaSenha">Confirmar Senha</label>
              <PasswordInput id="confirmaSenha" v-model="form.confirmarSenha" autocomplete="new-password" />
            </div>
          </div>

          <div class="bra-grid bra-acoes">
            <div class="col-12 md-6">
              <button type="submit" class="bra-btn bra-btn--primary bra-btn--block" :disabled="salvando">
                <i class="pi pi-check" aria-hidden="true" />
                <span>{{ modoEdicao ? 'Salvar Alterações' : 'Cadastrar' }}</span>
              </button>
            </div>
            <div v-if="modoEdicao" class="col-12 md-6">
              <button type="button" class="bra-btn bra-btn--danger-outline bra-btn--block" @click="confirmandoExclusao = true">
                <i class="pi pi-trash" aria-hidden="true" />
                <span>Excluir Minha Conta</span>
              </button>
            </div>
          </div>
        </form>
      </BaseCard>
    </div>
  </div>

  <ConfirmDialog
    v-model="confirmandoExclusao"
    titulo="Confirmar Exclusão"
    mensagem="Deseja realmente excluir sua conta e seus favoritos? Esta ação não poderá ser desfeita."
    rotulo-confirmar="Excluir"
    @confirmar="excluirConta"
  />
</template>
