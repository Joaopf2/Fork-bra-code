// ---------- UI ----------
export type Severidade = 'info' | 'success' | 'warn' | 'error'
export type TipoPosicao = 'Goleiro' | 'Linha'

export interface Opcao<T extends string | number = string | number> {
  value: T
  label: string
}

export interface MensagemForm {
  severidade: Severidade
  resumo: string
  detalhe?: string
}

// ---------- Contratos da bra-api (DTOs de resposta) ----------
export interface Clube {
  id: number
  nome: string
  totalPartidas?: number | null
  vitorias?: number | null
  empates?: number | null
  derrotas?: number | null
  golsMarcados?: number | null
  golsSofridos?: number | null
}

export interface TorcedorApi {
  id: number
  nome: string
  email: string
  clubeCoracao?: Clube | null
  atletasFavoritosIds?: number[] | null
}

export interface LoginResponseApi {
  torcedor?: TorcedorApi | null
  mensagem?: string
}

export interface AtletaResumoApi {
  id: number
  nome: string
  nacionalidade?: string | null
  posicoes?: string[] | null
  tipoPosicao?: string | null
  favoritado: boolean
}

export interface EstatisticaGoleiroApi {
  golsSofridos?: number | null
  chutesSofridos?: number | null
  defesas?: number | null
  porcentagemDefesa?: number | null
  jogosSemSofrerGols?: number | null
}

export interface EstatisticaLinhaApi {
  cruzamentos?: number | null
  desarmes?: number | null
  gols?: number | null
  assistencias?: number | null
  chutes?: number | null
  chutesNoGol?: number | null
}

export interface AtletaDetalheApi extends AtletaResumoApi {
  clubeId?: number | null
  clubeNome?: string | null
  mediaPartidas?: number | null
  cartaoAmarelo?: number | null
  cartaoVermelho?: number | null
  segundoCartaoAmarelo?: number | null
  faltasCometidas?: number | null
  faltasSofridas?: number | null
  estatisticasGoleiro?: EstatisticaGoleiroApi | null
  estatisticasLinha?: EstatisticaLinhaApi | null
}

export interface ComparacaoApi {
  timeA: Clube
  timeB: Clube
  chancesPartida?: {
    golsEsperadosTimeA?: number | null
    golsEsperadosTimeB?: number | null
    chanceVitoriaTimeA?: number | null
    chanceEmpate?: number | null
    chanceVitoriaTimeB?: number | null
  } | null
}

// ---------- Modelos usados pelas telas (equivalem aos DTOs do bra-jsf) ----------
export interface Torcedor {
  id: number
  nome: string
  email: string
  clubeCoracaoId: number | null
  clubeCoracaoNome: string | null
  atletasFavoritosIds: number[]
}

export interface AtletaResumo {
  id: number
  nome: string
  nacionalidade: string
  tipoPosicao: string
  setor: string[]
  favoritado: boolean
}

export interface AtletaDetalhe extends AtletaResumo {
  goleiro: boolean
  partidasJogadas: number
  cartaoAmarelo: number
  segundoCartaoAmarelo: number
  cartaoVermelho: number
  // goleiro
  defesas: number | null
  golsSofridos: number | null
  porcentagemDefesa: number | null
  jogosSemSofrerGols: number | null
  chutesSofridos: number | null
  // linha
  gols: number | null
  assistencias: number | null
  chutes: number | null
  chutesNoGol: number | null
  desarmes: number | null
  cruzamentos: number | null
}

export interface Comparacao {
  clubeA: Clube
  clubeB: Clube
  chanceVitoriaA: number
  chanceEmpate: number
  chanceVitoriaB: number
}

// ---------- Payloads de envio ----------
export interface NovoTorcedor {
  nome: string
  email: string
  senha: string
  clubeCoracaoId: number | null
}

export interface AtualizacaoTorcedor {
  nome: string
  email: string
  clubeCoracaoId: number | null
  novaSenha?: string
}
