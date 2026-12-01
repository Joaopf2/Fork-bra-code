<script setup lang="ts">
import type { MensagemForm } from '@/types'

const mensagens = defineModel<MensagemForm[]>({ default: () => [] })

const ICONES = {
  info: 'pi-info-circle',
  success: 'pi-check',
  warn: 'pi-exclamation-triangle',
  error: 'pi-times-circle',
} as const

function fechar(indice: number) {
  mensagens.value = mensagens.value.filter((_, i) => i !== indice)
}
</script>

<template>
  <div v-if="mensagens.length" class="bra-messages" role="alert">
    <div v-for="(m, i) in mensagens" :key="`${i}-${m.resumo}`" :class="['bra-message', `bra-message--${m.severidade}`]">
      <i :class="['pi', ICONES[m.severidade]]" aria-hidden="true" />
      <span class="bra-message__texto">
        <strong>{{ m.resumo }}</strong>
        <template v-if="m.detalhe"> {{ m.detalhe }}</template>
      </span>
      <button type="button" class="bra-message__fechar" aria-label="Fechar mensagem" @click="fechar(i)">
        <i class="pi pi-times" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
