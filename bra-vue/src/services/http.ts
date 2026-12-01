const BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'
const TIMEOUT_MS = 15_000 // mesmo valor de bra.api.timeout.seconds do bra-jsf

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

interface Opcoes {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  erroPadrao?: string
}

// A API devolve "campo: mensagem (valor rejeitado: X)"; o trecho final pode expor a senha digitada.
const VALOR_REJEITADO = /\s*\(valor rejeitado:.*\)\s*$/i

async function extrairMensagem(res: Response, fallback: string): Promise<string> {
  try {
    const corpo = await res.json()
    if (Array.isArray(corpo?.erros) && corpo.erros.length > 0) {
      return String(corpo.erros[0]).replace(VALOR_REJEITADO, '')
    }
    for (const chave of ['detail', 'message', 'erro']) {
      if (corpo?.[chave]) return String(corpo[chave])
    }
  } catch {
    /* corpo vazio ou não-JSON */
  }
  return fallback
}

export async function request<T>(path: string, opcoes: Opcoes = {}): Promise<T> {
  const temCorpo = opcoes.body !== undefined
  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method: opcoes.method ?? 'GET',
      headers: { Accept: 'application/json', ...(temCorpo ? { 'Content-Type': 'application/json' } : {}) },
      body: temCorpo ? JSON.stringify(opcoes.body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor.', 0)
  }

  if (!res.ok) {
    throw new ApiError(await extrairMensagem(res, opcoes.erroPadrao ?? 'Erro ao processar a requisição.'), res.status)
  }
  if (res.status === 204) return undefined as T
  const texto = await res.text()
  return (texto ? JSON.parse(texto) : undefined) as T
}
