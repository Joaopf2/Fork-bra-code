<script setup lang="ts">
import { computed, onMounted } from 'vue'
import AtletaBanner from '@/components/atletas/AtletaBanner.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import EmptyBox from '@/components/ui/EmptyBox.vue'
import StatList from '@/components/ui/StatList.vue'
import { useAtletas } from '@/composables/useAtletas'
import { useTituloPagina } from '@/composables/useTituloPagina'
import { useClubesStore } from '@/stores/clubes'
import type { Opcao, TipoPosicao } from '@/types'
import { exibir, percentual } from '@/utils/format'

useTituloPagina(() => 'Estatísticas Individuais – BRA')

const clubes = useClubesStore()
const { clubeId, posicao, atletaId, atletas, atual, opcoesAtletas, exibirEstatistica, salvandoFavorito, inicializar, alternarFavorito } =
  useAtletas()

const opcoesPosicao: Opcao<TipoPosicao>[] = [
  { value: 'Goleiro', label: 'Goleiro' },
  { value: 'Linha', label: 'Linha' },
]

const participacao = computed(() => [
  { rotulo: 'Partidas Jogadas:', valor: atual.value?.partidasJogadas ?? 0 },
  { rotulo: 'Cartões Amarelos:', valor: atual.value?.cartaoAmarelo ?? 0 },
  { rotulo: 'Segundo Cartão Amarelo:', valor: atual.value?.segundoCartaoAmarelo ?? 0 },
  { rotulo: 'Cartões Vermelhos:', valor: atual.value?.cartaoVermelho ?? 0 },
])

const goleiro = computed(() => {
  const a = atual.value
  return [
    { rotulo: 'Defesas:', valor: exibir(a?.defesas) },
    { rotulo: 'Gols Sofridos:', valor: exibir(a?.golsSofridos) },
    { rotulo: 'Porcentagem de Defesa:', valor: a?.porcentagemDefesa != null ? percentual(a.porcentagemDefesa) : '-' },
    { rotulo: 'Jogos Sem Sofrer Gols (Clean Sheets):', valor: exibir(a?.jogosSemSofrerGols) },
    { rotulo: 'Chutes Sofridos:', valor: exibir(a?.chutesSofridos) },
  ]
})

const linha = computed(() => {
  const a = atual.value
  return [
    { rotulo: 'Gols:', valor: exibir(a?.gols) },
    { rotulo: 'Assistências:', valor: exibir(a?.assistencias) },
    { rotulo: 'Chutes Totais:', valor: exibir(a?.chutes) },
    { rotulo: 'Chutes no Gol:', valor: exibir(a?.chutesNoGol) },
    { rotulo: 'Desarmes:', valor: exibir(a?.desarmes) },
    { rotulo: 'Cruzamentos:', valor: exibir(a?.cruzamentos) },
  ]
})

onMounted(inicializar)
</script>

<template>
  <!-- Filtros superiores -->
  <BaseCard class="bra-card--espaco">
    <div class="bra-grid">
      <div class="col-12 md-4">
        <label for="selTime" class="bra-label-filtro">TIME</label>
        <BaseSelect id="selTime" v-model="clubeId" :opcoes="clubes.opcoes" placeholder="Selecione o clube..." filtro />
      </div>
      <div class="col-12 md-4">
        <label for="selPosicao" class="bra-label-filtro">POSIÇÃO</label>
        <BaseSelect id="selPosicao" v-model="posicao" :opcoes="opcoesPosicao" placeholder="Selecione a posição..." />
      </div>
      <div class="col-12 md-4">
        <label for="selJogador" class="bra-label-filtro">JOGADOR (FAVORITOS NO TOPO)</label>
        <BaseSelect
          id="selJogador"
          v-model="atletaId"
          :opcoes="opcoesAtletas"
          placeholder="Selecione o jogador..."
          :disabled="atletas.length === 0"
          filtro
        />
      </div>
    </div>
  </BaseCard>

  <EmptyBox v-if="!exibirEstatistica || !atual" icone="pi-users">
    Selecione um time, uma posição e um jogador para exibir as estatísticas.
  </EmptyBox>

  <template v-else>
    <AtletaBanner :atleta="atual" :salvando="salvandoFavorito" @favoritar="alternarFavorito" />

    <div class="bra-grid">
      <div class="col-12 md-5">
        <BaseCard>
          <template #title>Participação e Disciplina</template>
          <StatList :itens="participacao" />
        </BaseCard>
      </div>

      <div class="col-12 md-7">
        <BaseCard>
          <template #title>{{ atual.goleiro ? 'Estatísticas de Jogo – Goleiro' : 'Estatísticas de Jogo – Linha' }}</template>
          <StatList :itens="atual.goleiro ? goleiro : linha" />
        </BaseCard>
      </div>
    </div>
  </template>
</template>
