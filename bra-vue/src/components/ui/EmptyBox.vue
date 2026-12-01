<script setup lang="ts">
defineProps<{ icone: string }>()
</script>

<template>
  <div class="bra-empty-box">
    <i :class="['pi', icone]" aria-hidden="true" />
    <span><slot /></span>
  </div>
</template>
