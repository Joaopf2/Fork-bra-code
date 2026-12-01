<script setup lang="ts">
import { setorFormatado } from '@/utils/format'
import type { AtletaDetalhe } from '@/types'

defineProps<{ atleta: AtletaDetalhe; salvando?: boolean }>()
defineEmits<{ favoritar: [] }>()
</script>

<template>
  <div class="bra-athlete-banner">
    <div>
      <div class="bra-athlete-pos">
        {{ atleta.goleiro ? 'GOLEIRO' : 'LINHA' }} • SETOR: {{ setorFormatado(atleta.setor) }}
      </div>
      <h2 class="bra-athlete-name">{{ atleta.nome }}</h2>
      <div class="bra-athlete-meta">Nacionalidade: <strong>{{ atleta.nacionalidade }}</strong></div>
    </div>

    <button
      type="button"
      :class="['bra-btn', atleta.favoritado ? 'bra-btn--warning' : 'bra-btn--ghost']"
      :disabled="salvando"
      :aria-pressed="atleta.favoritado"
      @click="$emit('favoritar')"
    >
      <i :class="['pi', atleta.favoritado ? 'pi-star-fill' : 'pi-star']" aria-hidden="true" />
      <span>{{ atleta.favoritado ? 'Favoritado' : 'Favoritar' }}</span>
    </button>
  </div>
</template>
