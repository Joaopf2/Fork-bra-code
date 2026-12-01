import { ref } from 'vue'
import type { Severidade } from '@/types'

export interface ToastItem {
  id: number
  severidade: Severidade
  resumo: string
  detalhe?: string
}

const VIDA_MS = 4500 // life="4500" do p:growl
const itens = ref<ToastItem[]>([])
let sequencia = 0

function remover(id: number) {
  itens.value = itens.value.filter((t) => t.id !== id)
}

function adicionar(severidade: Severidade, resumo: string, detalhe?: string) {
  const id = ++sequencia
  itens.value.push({ id, severidade, resumo, detalhe })
  setTimeout(() => remover(id), VIDA_MS)
}

/** Substitui FacesUtil.addInfo/addWarn/addError + p:growl. */
export function useToast() {
  return {
    itens,
    remover,
    info: (resumo: string, detalhe?: string) => adicionar('info', resumo, detalhe),
    warn: (resumo: string, detalhe?: string) => adicionar('warn', resumo, detalhe),
    error: (resumo: string, detalhe?: string) => adicionar('error', resumo, detalhe),
  }
}
