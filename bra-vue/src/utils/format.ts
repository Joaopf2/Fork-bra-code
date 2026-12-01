/** Valor numérico opcional → texto (hífen quando a API não enviou o dado). */
export const exibir = (valor: number | null | undefined): string | number => valor ?? '-'

/** 45.678 → "45.7%" (mesmo formato do ComparacaoBean.formatarPercentual). */
export const percentual = (valor: number): string => `${valor.toFixed(1)}%`

export const setorFormatado = (setor: string[]): string => (setor.length ? setor.join(', ') : '-')
