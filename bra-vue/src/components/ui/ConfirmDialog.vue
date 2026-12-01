<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const aberto = defineModel<boolean>({ default: false })
withDefaults(
  defineProps<{
    titulo: string
    mensagem: string
    icone?: string
    rotuloConfirmar?: string
    rotuloCancelar?: string
  }>(),
  { icone: 'pi-exclamation-triangle', rotuloConfirmar: 'Confirmar', rotuloCancelar: 'Cancelar' },
)
const emit = defineEmits<{ confirmar: [] }>()

const botaoCancelar = ref<HTMLButtonElement | null>(null)
const botaoConfirmar = ref<HTMLButtonElement | null>(null)

watch(aberto, async (v) => {
  if (v) {
    await nextTick()
    botaoCancelar.value?.focus()
  }
})

function confirmar() {
  aberto.value = false
  emit('confirmar')
}

function aoTeclar(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    aberto.value = false
  } else if (e.key === 'Tab') {
    // foco preso entre os dois botões
    const alvo = e.shiftKey ? botaoCancelar.value : botaoConfirmar.value
    if (document.activeElement === alvo) {
      e.preventDefault()
      ;(e.shiftKey ? botaoConfirmar.value : botaoCancelar.value)?.focus()
    }
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="aberto" class="bra-dialog-fundo" @mousedown.self="aberto = false">
        <div class="bra-dialog" role="alertdialog" aria-modal="true" aria-labelledby="bra-dialog-titulo" @keydown="aoTeclar">
          <h3 id="bra-dialog-titulo" class="bra-dialog__titulo">{{ titulo }}</h3>
          <div class="bra-dialog__corpo">
            <i :class="['pi', icone]" aria-hidden="true" />
            <p>{{ mensagem }}</p>
          </div>
          <div class="bra-dialog__acoes">
            <button ref="botaoCancelar" type="button" class="bra-btn bra-btn--flat" @click="aberto = false">
              {{ rotuloCancelar }}
            </button>
            <button ref="botaoConfirmar" type="button" class="bra-btn bra-btn--danger" @click="confirmar">
              {{ rotuloConfirmar }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
