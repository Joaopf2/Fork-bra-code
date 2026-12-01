<script setup lang="ts">
import { onMounted } from 'vue'
import ChancesPanel from '@/components/comparador/ChancesPanel.vue'
import ClubeStatsCard from '@/components/comparador/ClubeStatsCard.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import EmptyBox from '@/components/ui/EmptyBox.vue'
import { useComparacao } from '@/composables/useComparacao'
import { useTituloPagina } from '@/composables/useTituloPagina'
import { useClubesStore } from '@/stores/clubes'

useTituloPagina(() => 'Comparador de Times – BRA')

const clubes = useClubesStore()
const { clubeAId, clubeBId, resultado, inicializar } = useComparacao()

onMounted(inicializar)
</script>

<template>
  <BaseCard class="bra-card--espaco">
    <div class="bra-grid">
      <div class="col-12 md-5">
        <label for="selTimeA" class="bra-label-filtro">TIME A</label>
        <BaseSelect id="selTimeA" v-model="clubeAId" :opcoes="clubes.opcoes" placeholder="Selecione o Time A..." filtro />
      </div>

      <div class="col-12 md-2 bra-vs"><strong>VS</strong></div>

      <div class="col-12 md-5">
        <label for="selTimeB" class="bra-label-filtro">TIME B</label>
        <BaseSelect id="selTimeB" v-model="clubeBId" :opcoes="clubes.opcoes" placeholder="Selecione o Time B..." filtro />
      </div>
    </div>
  </BaseCard>

  <EmptyBox v-if="!resultado" icone="pi-chart-bar">
    Selecione dois clubes da Série A para comparar os números gerais e calcular as chances da partida.
  </EmptyBox>

  <template v-else>
    <div class="bra-grid">
      <div class="col-12 md-6"><ClubeStatsCard :clube="resultado.clubeA" /></div>
      <div class="col-12 md-6"><ClubeStatsCard :clube="resultado.clubeB" /></div>
    </div>
    <ChancesPanel :resultado="resultado" />
  </template>
</template>
