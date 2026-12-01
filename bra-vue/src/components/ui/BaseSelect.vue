<script setup lang="ts" generic="T extends string | number">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Opcao } from '@/types'

/** Equivalente ao p:selectOneMenu (com filter="true" e filterMatchMode="contains"). */
const modelo = defineModel<T | null>({ default: null })
const props = withDefaults(
  defineProps<{
    opcoes: Opcao<T>[]
    placeholder?: string
    id?: string
    disabled?: boolean
    filtro?: boolean
    invalido?: boolean
  }>(),
  { placeholder: 'Selecione...', disabled: false, filtro: false, invalido: false },
)

interface Linha {
  value: T | null
  label: string
}

const aberto = ref(false)
const busca = ref('')
const ativo = ref(0)
const raiz = ref<HTMLElement | null>(null)
const campoBusca = ref<HTMLInputElement | null>(null)
const gatilho = ref<HTMLButtonElement | null>(null)
const lista = ref<HTMLElement | null>(null)

const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const rotulo = computed(() => props.opcoes.find((o) => o.value === modelo.value)?.label ?? '')

const linhas = computed<Linha[]>(() => {
  const termo = normalizar(busca.value.trim())
  if (termo) return props.opcoes.filter((o) => normalizar(o.label).includes(termo))
  return [{ value: null, label: props.placeholder }, ...props.opcoes]
})

async function abrir() {
  if (props.disabled) return
  busca.value = ''
  aberto.value = true
  ativo.value = Math.max(
    0,
    linhas.value.findIndex((l) => l.value === modelo.value),
  )
  await nextTick()
  if (props.filtro) campoBusca.value?.focus()
  else lista.value?.focus()
  rolarParaAtivo()
}

function fechar(devolverFoco = true) {
  aberto.value = false
  if (devolverFoco) void nextTick(() => gatilho.value?.focus())
}

function escolher(valor: T | null) {
  modelo.value = valor
  fechar()
}

function rolarParaAtivo() {
  lista.value?.querySelector<HTMLElement>(`[data-i="${ativo.value}"]`)?.scrollIntoView({ block: 'nearest' })
}

function aoTeclar(e: KeyboardEvent) {
  if (!aberto.value) {
    if (e.key === 'ArrowDown' && !props.disabled) {
      e.preventDefault()
      void abrir()
    }
    return
  }
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      ativo.value = Math.min(ativo.value + 1, linhas.value.length - 1)
      break
    case 'ArrowUp':
      e.preventDefault()
      ativo.value = Math.max(ativo.value - 1, 0)
      break
    case 'Enter': {
      e.preventDefault()
      const linha = linhas.value[ativo.value]
      if (linha) escolher(linha.value)
      break
    }
    case 'Escape':
      e.preventDefault()
      fechar()
      break
    case 'Tab':
      fechar(false)
      break
  }
}

watch(busca, () => (ativo.value = 0))
watch(ativo, () => void nextTick(rolarParaAtivo))

function aoClicarFora(e: MouseEvent) {
  if (aberto.value && raiz.value && !raiz.value.contains(e.target as Node)) fechar(false)
}
onMounted(() => document.addEventListener('mousedown', aoClicarFora))
onBeforeUnmount(() => document.removeEventListener('mousedown', aoClicarFora))
</script>

<template>
  <div
    ref="raiz"
    :class="['bra-select', { 'is-open': aberto, 'is-disabled': props.disabled, 'is-invalid': props.invalido }]"
    @keydown="aoTeclar"
  >
    <button
      :id="props.id"
      ref="gatilho"
      type="button"
      class="bra-select__gatilho"
      :disabled="props.disabled"
      aria-haspopup="listbox"
      :aria-expanded="aberto"
      @click="aberto ? fechar() : abrir()"
    >
      <span :class="['bra-select__rotulo', { 'is-placeholder': !rotulo }]">{{ rotulo || props.placeholder }}</span>
      <i class="pi pi-chevron-down" aria-hidden="true" />
    </button>

    <div v-if="aberto" class="bra-select__painel">
      <div v-if="props.filtro" class="bra-select__filtro">
        <i class="pi pi-search" aria-hidden="true" />
        <input ref="campoBusca" v-model="busca" type="text" autocomplete="off" aria-label="Filtrar opções" />
      </div>
      <ul ref="lista" class="bra-select__lista" role="listbox" tabindex="-1">
        <li
          v-for="(linha, i) in linhas"
          :key="String(linha.value)"
          :data-i="i"
          role="option"
          :aria-selected="linha.value === modelo"
          :class="['bra-select__item', { 'is-ativo': i === ativo, 'is-selecionado': linha.value === modelo }]"
          @mousemove="ativo = i"
          @click="escolher(linha.value)"
        >
          {{ linha.label }}
        </li>
        <li v-if="!linhas.length" class="bra-select__vazio">Nenhum resultado encontrado</li>
      </ul>
    </div>
  </div>
</template>
