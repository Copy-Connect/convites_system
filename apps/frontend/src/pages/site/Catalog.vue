<template>
  <div class="site-body">
    <header class="site-intro">
      <PageTrail />
      <h1 class="title">Temas de convite de aniversário digital</h1>
      <p class="lede">Cada tema tem arte, letra, música e frases próprias. Toque em um para ver como fica no celular. Procura um personagem? <RouterLink class="link" to="/#personagens">Veja os temas de personagens</RouterLink>.</p>
    </header>
    <section v-for="group in siteGroups" :key="group.id">
      <div class="section-head">
        <h2 class="title-sm">Convites de {{ group.search }}</h2>
        <RouterLink class="link" :to="`/convites/${group.id}`">Sobre os convites de {{ group.search }}</RouterLink>
      </div>
      <ThemeLinks :group="group.id" :themes="group.themes" />
    </section>
    <StartCta title="Já sabe qual vai ser?" />
  </div>
</template>

<script setup lang="ts">
import PageTrail from '@/components/site/PageTrail.vue';
import StartCta from '@/components/site/StartCta.vue';
import ThemeLinks from '@/components/site/ThemeLinks.vue';
import { siteGroups } from '@/site/content';
import '@/components/site/site.css';
</script>
