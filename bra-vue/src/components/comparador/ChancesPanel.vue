<script setup lang="ts">
import { percentual } from '@/utils/format'
import type { Comparacao } from '@/types'

defineProps<{ resultado: Comparacao }>()
</script>

<template>
  <div class="bra-chances-panel">
    <div class="bra-chances-title">CHANCES DA PARTIDA</div>

    <div class="bra-chances-values">
      <div>
        <div class="bra-chance-number">{{ percentual(resultado.chanceVitoriaA) }}</div>
        <div class="bra-chance-label">Vitória {{ resultado.clubeA.nome }}</div>
      </div>
      <div>
        <div class="bra-chance-number">{{ percentual(resultado.chanceEmpate) }}</div>
        <div class="bra-chance-label">Empate</div>
      </div>
      <div>
        <div class="bra-chance-number">{{ percentual(resultado.chanceVitoriaB) }}</div>
        <div class="bra-chance-label">Vitória {{ resultado.clubeB.nome }}</div>
      </div>
    </div>

    <div
      class="bra-tri-bar"
      role="img"
      :aria-label="`Vitória ${resultado.clubeA.nome} ${percentual(resultado.chanceVitoriaA)}, empate ${percentual(resultado.chanceEmpate)}, vitória ${resultado.clubeB.nome} ${percentual(resultado.chanceVitoriaB)}`"
    >
      <div class="bra-bar-a" :style="{ width: `${resultado.chanceVitoriaA}%` }" />
      <div class="bra-bar-draw" :style="{ width: `${resultado.chanceEmpate}%` }" />
      <div class="bra-bar-b" :style="{ width: `${resultado.chanceVitoriaB}%` }" />
    </div>
  </div>
</template>
