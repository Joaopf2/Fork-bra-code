<script setup lang="ts">
import { computed } from 'vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import StatList from '@/components/ui/StatList.vue'
import { exibir } from '@/utils/format'
import type { Clube } from '@/types'

const props = defineProps<{ clube: Clube }>()

const itens = computed(() => [
  { rotulo: 'Total de Partidas:', valor: exibir(props.clube.totalPartidas) },
  { rotulo: 'Vitórias:', valor: exibir(props.clube.vitorias) },
  { rotulo: 'Empates:', valor: exibir(props.clube.empates) },
  { rotulo: 'Derrotas:', valor: exibir(props.clube.derrotas) },
  { rotulo: 'Gols Marcados:', valor: exibir(props.clube.golsMarcados) },
  { rotulo: 'Gols Sofridos:', valor: exibir(props.clube.golsSofridos) },
])
</script>

<template>
  <BaseCard>
    <template #title>
      <span class="bra-card__title--marca">{{ clube.nome }}</span>
    </template>
    <StatList :itens="itens" />
  </BaseCard>
</template>
