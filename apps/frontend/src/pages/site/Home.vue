<template>
  <div>
    <section class="hero">
      <div class="hero-inner">
        <div class="copy">
          <h1>Convite de aniversário digital, com confirmação de presença</h1>
          <p>Escolha um tema, coloque os dados da festa e envie o link pelo WhatsApp. O convite abre com música, e você vê na hora quem vai.</p>
          <p class="tag"><strong>{{ INVITE_PRICE.label }}</strong><span>o convite completo,<br />em um pagamento só</span></p>
          <div class="actions">
            <RouterLink class="btn btn-primary" :to="{ name: 'orders-new' }">Criar meu convite</RouterLink>
            <a class="more" href="#personagens">Ver os temas</a>
          </div>
        </div>
        <div class="phones" aria-hidden="true">
          <div class="phone left"><InvitePhone theme-slug="frozen" name="Alice" :age="5" still /></div>
          <div class="phone main"><InvitePhone theme-slug="homem-aranha" name="Miguel" :age="6" /></div>
          <div class="phone right"><InvitePhone theme-slug="super-mario" name="Davi" :age="7" still /></div>
          <img class="sticker one" :src="stickers.sonic" alt="" />
          <img class="sticker two" :src="stickers.stitch" alt="" />
        </div>
      </div>
    </section>

    <div class="site-body">
      <section id="personagens">
        <div class="section-head">
          <h2 class="title-sm">Os personagens que a criançada ama</h2>
          <RouterLink class="link" :to="{ name: 'register', query: { redirect: '/temas' } }">Ver os {{ otherThemes }} temas de personagens</RouterLink>
        </div>
        <ThemeLinks :themes="favorites" />
      </section>

      <PriceOffer />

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
import PriceOffer from '@/components/site/PriceOffer.vue';
import ThemeLinks from '@/components/site/ThemeLinks.vue';
import { superheroThemeOptions } from '@/invites/superheroes/catalog';
import { siteGroups, steps } from '@/site/content';
import { INVITE_PRICE } from '@/site/price';
import { stickers } from '@/utils/artwork';
import '@/components/site/site.css';

/** Personagens em destaque, na ordem em que aparecem. */
const favorites = ['homem-aranha', 'frozen', 'stitch', 'super-mario', 'patrulha-canina', 'minnie', 'sonic', 'minecraft', 'ladybug', 'pokemon', 'mickey', 'roblox', 'moana', 'naruto'].map(
  (slug) => superheroThemeOptions.find((theme) => theme.slug === slug)!,
);

const otherThemes = superheroThemeOptions.length - siteGroups.reduce((total, group) => total + group.themes.length, 0);
</script>

<style scoped>
.hero { overflow: hidden; color: #fff; background: var(--grape-700); }
.hero-inner { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 40px; align-items: center; width: min(1240px, 100%); margin: 0 auto; padding: 56px 24px; }
h1 { margin: 0; font: 600 clamp(2.2rem, 1.4rem + 3.2vw, 4rem) / 1.05 var(--font-display); text-wrap: balance; }
.copy p { max-width: 44ch; margin: 18px 0 28px; font-size: 1.15rem; color: #e6defe; }
.copy .tag { display: flex; align-items: center; gap: 14px; margin: -6px 0 26px; font-weight: 700; line-height: 1.25; color: #fff; }
.tag strong { padding: 7px 18px 9px; border-radius: 16px; font: 700 clamp(2.3rem, 1.8rem + 1.6vw, 3.1rem) / 1 var(--font-display); white-space: nowrap; color: var(--ink); background: var(--sun); rotate: -2deg; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; }
.actions .btn { --edge: var(--pumpkin-edge); }
.more { display: inline-flex; align-items: center; min-height: 48px; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
.phones { position: relative; display: grid; justify-items: center; }
.phones::before { content: ''; position: absolute; top: 50%; left: 50%; width: 460px; aspect-ratio: 1; border-radius: 50%; background: var(--pumpkin); translate: -50% -44%; }
.phone { grid-area: 1 / 1; width: 215px; }
.main { position: relative; z-index: 1; width: 245px; }
.left { translate: -150px 26px; rotate: -8deg; }
.right { translate: 150px 26px; rotate: 8deg; }
.phones .sticker { position: absolute; z-index: 2; bottom: -34px; width: 170px; }
.one { left: -14px; }
.two { right: -10px; animation-delay: 160ms; }

@media (max-width: 1000px) {
  .hero-inner { grid-template-columns: minmax(0, 1fr); gap: 34px; padding: 34px 18px 44px; }
  .phones::before { width: 330px; }
  .main { width: 190px; }
  .phone:not(.main) { width: 160px; }
  .left { translate: -108px 22px; }
  .right { translate: 108px 22px; }
  .phones .sticker { width: 122px; }
  .one { left: calc(50% - 178px); }
  .two { right: calc(50% - 176px); }
}
</style>
