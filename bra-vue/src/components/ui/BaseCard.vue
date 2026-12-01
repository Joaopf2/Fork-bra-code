<template>
  <section class="bra-card">
    <h3 v-if="$slots.title" class="bra-card__title"><slot name="title" /></h3>
    <slot />
  </section>
</template>
