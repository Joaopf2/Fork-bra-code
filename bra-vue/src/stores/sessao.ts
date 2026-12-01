import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Torcedor } from '@/types'

const CHAVE = 'bra.sessao'

function restaurar(): Torcedor | null {
  try {
    const bruto = sessionStorage.getItem(CHAVE)
    return bruto ? (JSON.parse(bruto) as Torcedor) : null
  } catch {
    return null
  }
}

/** Equivalente ao LoginBean (@SessionScoped): quem está logado. Vive enquanto a aba estiver aberta. */
export const useSessaoStore = defineStore('sessao', () => {
  const torcedor = ref<Torcedor | null>(restaurar())
  const logado = computed(() => torcedor.value?.id != null)

  function iniciar(novo: Torcedor) {
    torcedor.value = novo
    try {
      sessionStorage.setItem(CHAVE, JSON.stringify(novo))
    } catch {
      /* armazenamento indisponível: a sessão vale só em memória */
    }
  }

  function encerrar() {
    torcedor.value = null
    try {
      sessionStorage.removeItem(CHAVE)
    } catch {
      /* ignorado */
    }
  }

  return { torcedor, logado, iniciar, encerrar }
})
