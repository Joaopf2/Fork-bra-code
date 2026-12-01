<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
</script>

<template>
  <AppHeader />
  <main class="bra-container">
    <RouterView />
  </main>
  <ToastHost />
</template>
