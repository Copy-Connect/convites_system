<template>
  <div class="site-body">
    <header class="site-intro">
      <PageTrail />
      <h1 class="title">{{ group.heading }}</h1>
      <p class="lede">{{ group.intro }}</p>
    </header>
    <ThemeLinks :group="group.id" :themes="group.themes" />
    <section>
      <h2 class="title-sm">O que vai no convite</h2>
      <p>{{ group.details }}</p>
      <InviteParts />
    </section>
    <StartCta />
    <nav aria-label="Outros temas">
      <h2 class="title-sm">Outros temas</h2>
      <p>Veja também os <template v-for="(other, index) in others" :key="other.id"><template v-if="index"> e os </template><RouterLink class="link" :to="`/convites/${other.id}`">convites de {{ other.search }}</RouterLink></template>.</p>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import InviteParts from '@/components/site/InviteParts.vue';
import PageTrail from '@/components/site/PageTrail.vue';
import StartCta from '@/components/site/StartCta.vue';
import ThemeLinks from '@/components/site/ThemeLinks.vue';
import { findGroup, siteGroups } from '@/site/content';
import '@/components/site/site.css';

// O roteador só abre esta página para grupos que existem.
const group = findGroup(useRoute().params.group)!;
const others = siteGroups.filter((item) => item.id !== group.id);
</script>
