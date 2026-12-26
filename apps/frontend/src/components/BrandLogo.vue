<template>
  <img class="logo" :src="logo" alt="ConviPlay" width="600" height="128" />
</template>

<script setup lang="ts">
import logo from '@/assets/brand/conviplay-fundo-escuro.svg';
</script>

<style scoped>
.logo { display: block; width: auto; height: var(--logo-height, 40px); }
</style>
