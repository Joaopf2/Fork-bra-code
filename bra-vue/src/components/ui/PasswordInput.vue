<script setup lang="ts">
import { computed, ref } from 'vue'

const modelo = defineModel<string>({ default: '' })
const props = withDefaults(
  defineProps<{ id: string; feedback?: boolean; invalido?: boolean; autocomplete?: string }>(),
  { feedback: false, invalido: false, autocomplete: 'current-password' },
)

const visivel = ref(false)

const forca = computed(() => {
  const s = modelo.value
  if (!s) return { nivel: 0, texto: 'Insira uma senha' }
  let pontos = 0
  if (s.length >= 6) pontos++
  if (/[a-z]/.test(s) && /[A-Z]/.test(s)) pontos++
  if (/\d/.test(s)) pontos++
  if (/[^A-Za-z0-9]/.test(s) || s.length >= 12) pontos++
  if (pontos <= 1) return { nivel: 1, texto: 'Fraca' }
  return pontos === 2 ? { nivel: 2, texto: 'Média' } : { nivel: 3, texto: 'Forte' }
})
</script>

<template>
  <div class="bra-password">
    <div class="bra-password__campo">
      <input
        :id="props.id"
        v-model="modelo"
        :type="visivel ? 'text' : 'password'"
        :class="['bra-input', { 'is-invalid': props.invalido }]"
        :autocomplete="props.autocomplete"
      />
      <button
        type="button"
        class="bra-password__toggle"
        :aria-label="visivel ? 'Ocultar senha' : 'Mostrar senha'"
        :aria-pressed="visivel"
        @click="visivel = !visivel"
      >
        <i :class="['pi', visivel ? 'pi-eye-slash' : 'pi-eye']" aria-hidden="true" />
      </button>
    </div>
    <div v-if="props.feedback" class="bra-password__forca" :data-nivel="forca.nivel">
      <div class="bra-password__barra"><span /></div>
      <small>{{ forca.texto }}</small>
    </div>
  </div>
</template>
