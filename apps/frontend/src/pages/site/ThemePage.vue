<template>
  <div class="site-body">
    <article class="theme">
      <div class="stage"><div class="stage-phone"><InvitePhone :theme-slug="theme.slug" :name="sample.name" :age="sample.age" /></div></div>
      <div class="copy">
        <PageTrail />
        <h1 class="title">{{ text.title }}</h1>
        <p class="lede">{{ text.about }}</p>
        <RouterLink class="btn btn-primary" :to="{ name: 'orders-new', query: { tema: theme.slug } }">Usar este tema</RouterLink>
        <p class="hint">{{ INVITE_PRICE.label }}, em um pagamento só. Você vê a prévia com os seus dados antes de pagar.</p>

        <h2 class="title-sm">O que está escrito nele</h2>
        <ul>
          <li>Abertura: {{ look.copy.entry }}</li>
          <li>Chamada: {{ look.copy.heroEyebrow }}</li>
          <li>Idade, no exemplo de {{ sample.age }} {{ sample.age === 1 ? 'ano' : 'anos' }}: {{ look.copy.age(sample.age) }}</li>
        </ul>

        <h2 class="title-sm">Mensagem para enviar com o link</h2>
        <blockquote>{{ text.message }}</blockquote>
      </div>
    </article>

    <section>
      <h2 class="title-sm">O convidado também encontra</h2>
      <InviteParts />
    </section>

    <section>
      <div class="section-head">
        <h2 class="title-sm">Temas parecidos</h2>
        <RouterLink class="link" :to="`/convites/${group.id}`">Ver todos os convites de {{ group.search }}</RouterLink>
      </div>
      <ThemeLinks :group="group.id" :themes="similar" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import InvitePhone from '@/components/InvitePhone.vue';
import InviteParts from '@/components/site/InviteParts.vue';
import PageTrail from '@/components/site/PageTrail.vue';
import ThemeLinks from '@/components/site/ThemeLinks.vue';
import { getSuperheroTheme } from '@/invites/superheroes/themes';
import { findGroup, findTheme } from '@/site/content';
import { INVITE_PRICE } from '@/site/price';
import { themeTexts } from '@/site/themeTexts';
import '@/components/site/site.css';

// O roteador só abre esta página para temas que existem.
const { params } = useRoute();
const group = findGroup(params.group)!;
const theme = findTheme(group, params.theme)!;
const text = themeTexts[theme.slug];
const look = getSuperheroTheme(theme.slug);
const sample = group.id === 'infantil-evangelico' ? { name: 'Alice', age: 3 } : { name: 'Marina', age: 40 };

// Os próximos da lista, dando a volta: assim todo tema recebe links de outros.
const position = group.themes.indexOf(theme);
const similar = Array.from({ length: 6 }, (_, step) => group.themes[(position + step + 1) % group.themes.length]);
</script>

<style scoped>
.theme { display: grid; grid-template-columns: minmax(280px, 380px) minmax(0, 1fr); gap: 30px 56px; align-items: start; }
.stage { display: grid; place-items: center; padding: 34px 20px; border-radius: 32px; background: var(--grape-700); }
.stage-phone { width: min(250px, 62vw); }
.copy { display: grid; justify-items: start; gap: 14px; }
.copy h2 { margin-top: 14px; }
.hint { margin: 0; color: var(--muted); }
.copy ul { display: grid; gap: 8px; margin: 0; padding-left: 1.2em; max-width: 62ch; }
blockquote { margin: 0; max-width: 60ch; padding: 16px 20px; border-radius: 20px 20px 20px 6px; background: var(--grape-100); }
@media (max-width: 800px) {
  .theme { grid-template-columns: minmax(0, 1fr); }
  .copy { order: -1; }
}
</style>
