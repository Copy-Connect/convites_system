<template>
  <div>
    <section class="hero">
      <div class="hero-inner">
        <div class="copy">
          <h1>Convite de aniversário digital, com confirmação de presença</h1>
          <p>Escolha um tema, coloque os dados da festa e envie o link pelo WhatsApp. O convite abre com música, e você vê na hora quem vai.</p>
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="{ name: 'orders-new' }">Criar meu convite</RouterLink>
            <RouterLink class="more" to="/convites">Ver os temas</RouterLink>
          </div>
        </div>
        <div class="phones" aria-hidden="true">
          <div class="phone left"><InvitePhone theme-slug="arca-de-noe" name="Alice" :age="3" still /></div>
          <div class="phone main"><InvitePhone theme-slug="boteco-do-aniversariante" name="Rafael" :age="40" /></div>
          <div class="phone right"><InvitePhone theme-slug="leao-de-juda" name="Marcos" :age="50" still /></div>
        </div>
      </div>
    </section>

    <div class="site-body">
      <section>
        <h2 class="title-sm">Como funciona</h2>
        <ol class="steps">
          <li v-for="step in steps" :key="step.title"><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li>
        </ol>
      </section>

      <section v-for="group in siteGroups" :key="group.id">
        <div class="section-head">
          <h2 class="title-sm">Convites de {{ group.search }}</h2>
          <RouterLink class="link" :to="`/convites/${group.id}`">Ver os {{ group.themes.length }} temas</RouterLink>
        </div>
        <ThemeLinks :group="group.id" :themes="group.themes.slice(0, 6)" />
      </section>
      <p class="lede">
        Na sua conta há outros {{ otherThemes }} temas, para festas de super-heróis, desenhos, animes e jogos.
        <RouterLink class="link" :to="{ name: 'register' }">Crie a conta</RouterLink> para ver todos.
      </p>

      <section>
        <h2 class="title-sm">O que vai no convite</h2>
        <InviteParts />
      </section>

      <section class="guides">
        <h2 class="title-sm">Antes de convidar</h2>
        <p>
          Sem ideia do que escrever? Veja as <RouterLink class="link" to="/frases-para-convite-de-aniversario">frases para convite de aniversário</RouterLink>.
          Para saber quando enviar e como cobrar resposta, leia <RouterLink class="link" to="/como-fazer-convite-digital">como fazer um convite digital</RouterLink>.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import InvitePhone from '@/components/InvitePhone.vue';
import InviteParts from '@/components/site/InviteParts.vue';
import ThemeLinks from '@/components/site/ThemeLinks.vue';
import { superheroThemeOptions } from '@/invites/superheroes/catalog';
import { siteGroups, steps } from '@/site/content';
import '@/components/site/site.css';

const otherThemes = superheroThemeOptions.length - siteGroups.reduce((total, group) => total + group.themes.length, 0);
</script>

<style scoped>
.hero { overflow: hidden; color: #fff; background: var(--grape-700); }
.hero-inner { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 40px; align-items: center; width: min(1240px, 100%); margin: 0 auto; padding: 56px 24px; }
h1 { margin: 0; font: 600 clamp(2.2rem, 1.4rem + 3.2vw, 4rem) / 1.05 var(--font-display); text-wrap: balance; }
.copy p { max-width: 44ch; margin: 18px 0 28px; font-size: 1.15rem; color: #e6defe; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
.actions .btn { --edge: var(--pumpkin-edge); }
.more { display: inline-flex; align-items: center; min-height: 48px; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
.phones { position: relative; display: grid; justify-items: center; }
.phones::before { content: ''; position: absolute; top: 50%; left: 50%; width: 460px; aspect-ratio: 1; border-radius: 50%; background: var(--pumpkin); translate: -50% -44%; }
.phone { grid-area: 1 / 1; width: 215px; }
.main { position: relative; z-index: 1; width: 245px; }
.left { translate: -150px 26px; rotate: -8deg; }
.right { translate: 150px 26px; rotate: 8deg; }

@media (max-width: 1000px) {
  .hero-inner { grid-template-columns: minmax(0, 1fr); gap: 34px; padding: 34px 18px 44px; }
  .phones::before { width: 330px; }
  .main { width: 190px; }
  .phone:not(.main) { width: 160px; }
  .left { translate: -108px 22px; }
  .right { translate: 108px 22px; }
}
</style>
