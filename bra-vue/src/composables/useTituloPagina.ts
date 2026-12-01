import { watchEffect } from 'vue'

export function useTituloPagina(titulo: () => string) {
  watchEffect(() => {
    document.title = titulo()
  })
}
