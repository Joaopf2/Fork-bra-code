import { ref, watch } from 'vue'
import { compararClubes } from '@/services/clubes'
import { useClubesStore } from '@/stores/clubes'
import type { Comparacao } from '@/types'
import { useToast } from './useToast'

/** Equivalente ao ComparacaoBean (@ViewScoped) do bra-jsf. */
export function useComparacao() {
  const clubesStore = useClubesStore()
  const toast = useToast()

  const clubeAId = ref<number | null>(null)
  const clubeBId = ref<number | null>(null)
  const resultado = ref<Comparacao | null>(null)
  let versao = 0

  async function inicializar() {
    try {
      await clubesStore.carregar()
    } catch {
      toast.error('Erro', 'Não foi possível carregar os clubes da Série A.')
    }
  }

  async function comparar() {
    const v = ++versao
    const a = clubeAId.value
    const b = clubeBId.value
    if (a == null || b == null) {
      resultado.value = null
      return
    }
    if (a === b) {
      resultado.value = null
      toast.warn('Seleção inválida', 'Selecione dois clubes diferentes para realizar a comparação.')
      return
    }
    try {
      const r = await compararClubes(a, b)
      if (v === versao) resultado.value = r
    } catch (e) {
      if (v === versao) {
        resultado.value = null
        toast.error('Erro na comparação', e instanceof Error ? e.message : undefined)
      }
    }
  }

  // o p:ajax do JSF disparava a comparação a cada mudança de A ou B
  watch([clubeAId, clubeBId], () => void comparar())

  return { clubeAId, clubeBId, resultado, inicializar }
}
