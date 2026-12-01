import { computed, ref, watch } from 'vue'
import { alternarFavorito as alternarFavoritoApi, buscarDetalhes, listarPorClubeEPosicao } from '@/services/atletas'
import { useClubesStore } from '@/stores/clubes'
import { useSessaoStore } from '@/stores/sessao'
import type { AtletaDetalhe, AtletaResumo, Opcao, TipoPosicao } from '@/types'
import { useToast } from './useToast'

/** Equivalente ao AtletaBean (@ViewScoped) do bra-jsf. */
export function useAtletas() {
  const sessao = useSessaoStore()
  const clubesStore = useClubesStore()
  const toast = useToast()

  const clubeId = ref<number | null>(null)
  const posicao = ref<TipoPosicao | null>(null)
  const atletaId = ref<number | null>(null)
  const atletas = ref<AtletaResumo[]>([])
  const atual = ref<AtletaDetalhe | null>(null)
  const salvandoFavorito = ref(false)

  // descarta respostas antigas quando o usuário troca o filtro rapidamente
  let versaoLista = 0
  let versaoDetalhe = 0

  const torcedorId = computed(() => sessao.torcedor?.id ?? null)
  const opcoesAtletas = computed<Opcao<number>[]>(() =>
    atletas.value.map((a) => ({ value: a.id, label: a.favoritado ? `★ ${a.nome}` : a.nome })),
  )

  async function inicializar() {
    // pré-seleciona o clube do coração do torcedor
    clubeId.value = sessao.torcedor?.clubeCoracaoId ?? null
    try {
      await clubesStore.carregar()
    } catch {
      toast.error('Erro', 'Não foi possível carregar os clubes da Série A.')
    }
  }

  async function carregarLista() {
    if (clubeId.value == null || posicao.value == null) {
      atletas.value = []
      return
    }
    const v = ++versaoLista
    try {
      const lista = await listarPorClubeEPosicao(clubeId.value, posicao.value, torcedorId.value)
      if (v === versaoLista) atletas.value = lista
    } catch {
      if (v === versaoLista) {
        atletas.value = []
        toast.error('Erro', 'Não foi possível carregar os atletas.')
      }
    }
  }

  async function carregarDetalhe() {
    const v = ++versaoDetalhe
    if (atletaId.value == null) {
      atual.value = null
      return
    }
    try {
      const detalhe = await buscarDetalhes(atletaId.value, torcedorId.value)
      if (v === versaoDetalhe) atual.value = detalhe
    } catch {
      if (v === versaoDetalhe) {
        atual.value = null
        toast.error('Erro', 'Não foi possível carregar as estatísticas do atleta.')
      }
    }
  }

  // onFiltroChange: trocar time/posição zera o atleta e recarrega a lista
  watch([clubeId, posicao], () => {
    atletaId.value = null
    atual.value = null
    versaoDetalhe++
    void carregarLista()
  })
  // onAtletaChange
  watch(atletaId, () => void carregarDetalhe())

  async function alternarFavorito() {
    const a = atual.value
    const tid = torcedorId.value
    if (!a || tid == null || salvandoFavorito.value) return
    salvandoFavorito.value = true
    try {
      await alternarFavoritoApi(tid, a.id, a.favoritado)
      // recarrega a lista: o back-end devolve os favoritos no topo
      await carregarLista()
      const atualizado = await buscarDetalhes(a.id, tid)
      atual.value = atualizado
      toast.info(
        'Favoritos',
        atualizado.favoritado
          ? `${atualizado.nome} adicionado aos favoritos.`
          : `${atualizado.nome} removido dos favoritos.`,
      )
    } catch {
      toast.error('Erro', 'Não foi possível atualizar o status de favorito.')
    } finally {
      salvandoFavorito.value = false
    }
  }

  return {
    clubeId,
    posicao,
    atletaId,
    atletas,
    atual,
    opcoesAtletas,
    exibirEstatistica: computed(() => atual.value != null),
    salvandoFavorito,
    inicializar,
    alternarFavorito,
  }
}
