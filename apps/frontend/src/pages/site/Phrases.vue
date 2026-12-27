<template>
  <article class="site-body reading-page">
    <header class="site-intro">
      <PageTrail />
      <h1 class="title">Frases para convite de aniversário</h1>
      <p class="lede">Ideias curtas para copiar, trocar o nome e enviar. Um bom convite diz quem faz aniversário, quando e onde é a festa e até que dia confirmar.</p>
      <p class="jump"><template v-for="(group, index) in phraseGroups" :key="group.id"><template v-if="index"> · </template><a class="link" :href="`#${group.id}`">{{ labels[index] }}</a></template></p>
    </header>
    <section v-for="group in phraseGroups" :id="group.id" :key="group.id" class="reading">
      <h2 class="title-sm">{{ group.title }}</h2>
      <p>{{ group.note }}</p>
      <ul><li v-for="phrase in group.phrases" :key="phrase">{{ phrase }}</li></ul>
      <p v-if="themeLinks[group.id]"><RouterLink class="link" :to="themeLinks[group.id].to">{{ themeLinks[group.id].label }}</RouterLink></p>
    </section>
    <section class="reading">
      <h2 class="title-sm">Modelo completo de texto</h2>
      <blockquote>Oi, Carla! A Alice vai fazer 5 anos e quer você na festa. Será no sábado, 20 de março, às 15h, na Rua das Flores, 120. Confirme até o dia 13, por favor.</blockquote>
      <p>Em um convite digital, o dia, o horário e o endereço já aparecem na tela. A mensagem pode ser só uma frase carinhosa e o link.</p>
    </section>
    <StartCta title="Coloque a sua frase em um convite" />
  </article>
</template>

<script setup lang="ts">
import PageTrail from '@/components/site/PageTrail.vue';
import StartCta from '@/components/site/StartCta.vue';
import { phraseGroups } from '@/site/content';
import '@/components/site/site.css';

const labels = ['Infantil', 'Adulto', 'Engraçadas', 'Evangélicas', 'WhatsApp'];
const themeLinks: Record<string, { to: string; label: string }> = {
  engracadas: { to: '/convites/aniversario-adulto', label: 'Ver convites engraçados para adultos' },
  evangelicas: { to: '/convites/aniversario-evangelico', label: 'Ver convites evangélicos com versículo' },
  infantil: { to: '/convites/infantil-evangelico', label: 'Ver convites infantis com histórias da Bíblia' },
};
</script>

<style scoped>
.jump { margin: 0; line-height: 2; }
blockquote { margin: 0 0 14px; padding: 16px 20px; border-radius: 20px 20px 20px 6px; background: var(--grape-100); font-size: 1.06rem; }
</style>
