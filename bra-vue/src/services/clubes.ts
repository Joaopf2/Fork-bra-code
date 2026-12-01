import type { Clube, Comparacao, ComparacaoApi } from '@/types'
import { request } from './http'
import { toComparacao } from './mappers'

export const listarClubes = () =>
  request<Clube[]>('/clubes', { erroPadrao: 'Não foi possível carregar os clubes da Série A.' })

export async function compararClubes(timeAId: number, timeBId: number): Promise<Comparacao> {
  const api = await request<ComparacaoApi>(`/clubes/comparacao?timeAId=${timeAId}&timeBId=${timeBId}`, {
    erroPadrao: 'Não foi possível calcular a comparação entre os clubes selecionados.',
  })
  return toComparacao(api)
}
