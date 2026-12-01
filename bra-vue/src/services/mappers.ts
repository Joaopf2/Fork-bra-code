import type {
  AtletaDetalhe,
  AtletaDetalheApi,
  AtletaResumo,
  AtletaResumoApi,
  Comparacao,
  ComparacaoApi,
  Torcedor,
  TorcedorApi,
} from '@/types'

export function toTorcedor(api: TorcedorApi): Torcedor {
  return {
    id: api.id,
    nome: api.nome,
    email: api.email,
    clubeCoracaoId: api.clubeCoracao?.id ?? null,
    clubeCoracaoNome: api.clubeCoracao?.nome ?? null,
    atletasFavoritosIds: api.atletasFavoritosIds ?? [],
  }
}

export function toAtletaResumo(api: AtletaResumoApi): AtletaResumo {
  return {
    id: api.id,
    nome: api.nome,
    nacionalidade: api.nacionalidade ?? '',
    tipoPosicao: api.tipoPosicao ?? '',
    setor: api.posicoes ?? [],
    favoritado: api.favoritado,
  }
}

const arredondar = (n: number, casas: number) => Math.round(n * 10 ** casas) / 10 ** casas

export function toAtletaDetalhe(api: AtletaDetalheApi): AtletaDetalhe {
  const g = api.estatisticasGoleiro
  const l = api.estatisticasLinha
  const porcentagem = g?.porcentagemDefesa

  return {
    ...toAtletaResumo(api),
    // mesma regra do AtletaDTO.isGoleiro() do bra-jsf
    goleiro: (api.tipoPosicao ?? '').toLowerCase() === 'goleiro' || g?.defesas != null || porcentagem != null,
    partidasJogadas: arredondar(api.mediaPartidas ?? 0, 2),
    cartaoAmarelo: api.cartaoAmarelo ?? 0,
    segundoCartaoAmarelo: api.segundoCartaoAmarelo ?? 0,
    cartaoVermelho: api.cartaoVermelho ?? 0,
    defesas: g?.defesas ?? null,
    golsSofridos: g?.golsSofridos ?? null,
    porcentagemDefesa: porcentagem != null ? arredondar(porcentagem, 1) : null,
    jogosSemSofrerGols: g?.jogosSemSofrerGols ?? null,
    chutesSofridos: g?.chutesSofridos ?? null,
    gols: l?.gols ?? null,
    assistencias: l?.assistencias ?? null,
    chutes: l?.chutes ?? null,
    chutesNoGol: l?.chutesNoGol ?? null,
    desarmes: l?.desarmes ?? null,
    cruzamentos: l?.cruzamentos ?? null,
  }
}

export function toComparacao(api: ComparacaoApi): Comparacao {
  const c = api.chancesPartida
  return {
    clubeA: api.timeA,
    clubeB: api.timeB,
    chanceVitoriaA: c?.chanceVitoriaTimeA ?? 0,
    chanceEmpate: c?.chanceEmpate ?? 0,
    chanceVitoriaB: c?.chanceVitoriaTimeB ?? 0,
  }
}
