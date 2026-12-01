<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { itens, remover } = useToast()

const ICONES = {
  info: 'pi-info-circle',
  success: 'pi-check',
  warn: 'pi-exclamation-triangle',
  error: 'pi-times-circle',
} as const
</script>

<template>
  <div class="bra-toasts" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="t in itens" :key="t.id" :class="['bra-toast', `bra-toast--${t.severidade}`]" role="status">
        <i :class="['pi', ICONES[t.severidade]]" aria-hidden="true" />
        <div class="bra-toast__corpo">
          <strong>{{ t.resumo }}</strong>
          <span v-if="t.detalhe">{{ t.detalhe }}</span>
        </div>
        <button type="button" class="bra-message__fechar" aria-label="Fechar notificação" @click="remover(t.id)">
          <i class="pi pi-times" aria-hidden="true" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
