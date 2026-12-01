import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { listarClubes } from '@/services/clubes'
import type { Clube, Opcao } from '@/types'

/** Os 20 clubes da Série A são carregados uma vez e reaproveitados por todas as telas. */
export const useClubesStore = defineStore('clubes', () => {
  const lista = ref<Clube[]>([])
  const carregando = ref(false)
  const opcoes = computed<Opcao<number>[]>(() => lista.value.map((c) => ({ value: c.id, label: c.nome })))

  async function carregar() {
    if (lista.value.length > 0 || carregando.value) return
    carregando.value = true
    try {
      lista.value = await listarClubes()
    } finally {
      carregando.value = false
    }
  }

  return { lista, opcoes, carregando, carregar }
})
