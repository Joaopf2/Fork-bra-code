<script setup lang="ts">
interface StatItem {
  rotulo: string
  valor: string | number
}
defineProps<{ itens: StatItem[] }>()
</script>

<template>
  <dl class="bra-stat-list">
    <template v-for="item in itens" :key="item.rotulo">
      <dt>{{ item.rotulo }}</dt>
      <dd>{{ item.valor }}</dd>
    </template>
  </dl>
</template>
