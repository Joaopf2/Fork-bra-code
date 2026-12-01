import type { AtletaDetalhe, AtletaDetalheApi, AtletaResumo, AtletaResumoApi, TipoPosicao } from '@/types'
import { request } from './http'
import { toAtletaDetalhe, toAtletaResumo } from './mappers'

export async function listarPorClubeEPosicao(
  clubeId: number,
  posicao: TipoPosicao,
  torcedorId: number | null,
): Promise<AtletaResumo[]> {
  const query = new URLSearchParams({ posicao })
  if (torcedorId != null) query.set('torcedorId', String(torcedorId))
  const lista = await request<AtletaResumoApi[]>(`/clubes/${clubeId}/atletas?${query}`)
  return lista.map(toAtletaResumo)
}

export async function buscarDetalhes(atletaId: number, torcedorId: number | null): Promise<AtletaDetalhe> {
  const query = torcedorId != null ? `?torcedorId=${torcedorId}` : ''
  const api = await request<AtletaDetalheApi>(`/atletas/${atletaId}/estatisticas${query}`)
  return toAtletaDetalhe(api)
}

/** Favorita (POST) ou desfavorita (DELETE) conforme o estado atual. */
export async function alternarFavorito(torcedorId: number, atletaId: number, jaFavoritado: boolean): Promise<void> {
  await request(`/torcedores/${torcedorId}/favoritos/${atletaId}`, {
    method: jaFavoritado ? 'DELETE' : 'POST',
  })
}
