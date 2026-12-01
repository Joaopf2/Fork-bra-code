import type { AtualizacaoTorcedor, LoginResponseApi, NovoTorcedor, Torcedor, TorcedorApi } from '@/types'
import { ApiError, request } from './http'
import { toTorcedor } from './mappers'

/** Retorna o torcedor autenticado ou `null` quando as credenciais são inválidas (HTTP 401). */
export async function autenticar(email: string, senha: string): Promise<Torcedor | null> {
  try {
    const resp = await request<LoginResponseApi>('/auth/login', { method: 'POST', body: { email, senha } })
    return resp?.torcedor ? toTorcedor(resp.torcedor) : null
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null
    throw e
  }
}

export async function cadastrar(dados: NovoTorcedor): Promise<Torcedor> {
  const api = await request<TorcedorApi>('/torcedores', {
    method: 'POST',
    body: dados,
    erroPadrao: 'Não foi possível concluir o cadastro.',
  })
  return toTorcedor(api)
}

export async function atualizar(id: number, dados: AtualizacaoTorcedor): Promise<Torcedor> {
  const api = await request<TorcedorApi>(`/torcedores/${id}`, {
    method: 'PUT',
    body: dados,
    erroPadrao: 'Não foi possível atualizar os dados.',
  })
  return toTorcedor(api)
}

export const excluir = (id: number) =>
  request<void>(`/torcedores/${id}`, { method: 'DELETE', erroPadrao: 'Não foi possível excluir a conta selecionada.' })
