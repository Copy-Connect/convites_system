<template>
  <div class="scene" @pointermove="follow">
    <header class="intro">
      <RouterLink to="/"><BrandLogo class="brand" /></RouterLink>
      <h1>A festa começa no convite</h1>
      <p>Escolha o personagem, coloque o nome e envie o link. O convite abre com música e recebe as confirmações.</p>
    </header>

    <main class="form-side">
      <div class="form-card"><slot /></div>
    </main>

    <section class="demo" aria-label="Experimente um convite">
      <div class="sun" aria-hidden="true" />
      <span v-for="item in decor" :key="item.name" class="float" :class="item.name" aria-hidden="true">
        <img class="sticker" :src="stickers[item.name]" alt="" :style="{ animationDelay: item.delay }" />
      </span>

      <div class="demo-phone"><InvitePhone :theme-slug="slug" :name="name" :age="7" /></div>

      <div class="controls">
        <label>
          Experimente com um nome
          <input v-model="name" class="input" maxlength="24" placeholder="Digite o nome da criança" @focus="stopTour" />
        </label>
        <div class="picks" role="group" aria-label="Escolha um tema">
          <button
            v-for="option in options"
            :key="option"
            type="button"
            :class="{ active: option === slug }"
            :aria-pressed="option === slug"
            :aria-label="getSuperheroTheme(option).name"
            :title="getSuperheroTheme(option).name"
            @click="pick(option)"
          >
            <ThemeThumb :slug="option" :ratio="1" close-up />
          </button>
        </div>
      </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import BrandLogo from './BrandLogo.vue';
import InvitePhone from './InvitePhone.vue';
import SiteFooter from './SiteFooter.vue';
import ThemeThumb from './ThemeThumb.vue';
import { getSuperheroTheme } from '@/invites/superheroes/themes';
import { stickers } from '@/utils/artwork';

const options = ['ladybug', 'superman', 'vingadores', 'pj-masks', 'os-incriveis', 'jovens-titans'];
const decor = [
  { name: 'sonic', delay: '150ms' },
  { name: 'stitch', delay: '280ms' },
  { name: 'aranha-salto', delay: '410ms' },
  { name: 'mcqueen', delay: '540ms' },
  { name: 'branca-de-neve', delay: '670ms' },
];

const slug = ref(options[0]);
const name = ref('Alice');
let tour: number | undefined;

function stopTour() {
  clearInterval(tour);
}

function pick(option: string) {
  stopTour();
  slug.value = option;
}

function follow(event: PointerEvent) {
  if (event.pointerType !== 'mouse') {
    return;
  }

  const scene = event.currentTarget as HTMLElement;
  scene.style.setProperty('--mx', (event.clientX / window.innerWidth - 0.5).toFixed(3));
  scene.style.setProperty('--my', (event.clientY / window.innerHeight - 0.5).toFixed(3));
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tour = window.setInterval(() => {
      slug.value = options[(options.indexOf(slug.value) + 1) % options.length];
    }, 4200);
  }
});
onUnmounted(stopTour);
</script>

<style scoped>
.scene {
  --mx: 0;
  --my: 0;
  display: grid;
  grid-template: 'intro' auto 'form' auto 'demo' auto / minmax(0, 1fr);
  gap: 22px;
  min-height: 100dvh;
  padding: 22px 18px 34px;
  overflow: hidden;
  color: #fff;
  background: var(--grape-700);
}

.intro { grid-area: intro; }
.brand { --logo-height: 48px; }
.intro h1 { margin: 14px 0 0; font: 600 clamp(2.3rem, 9vw, 4.5rem) / 1 var(--font-display); text-wrap: balance; }
.intro p { max-width: 46ch; margin: 12px 0 0; color: #e6defe; font-size: 1.08rem; }

.form-side { grid-area: form; position: relative; z-index: 4; display: grid; align-items: center; }
.form-card {
  width: 100%;
  max-width: 460px;
  margin-inline: auto;
  padding: clamp(22px, 3vw, 36px);
  border-radius: 30px;
  color: var(--ink);
  background: var(--paper);
}

.demo { grid-area: demo; position: relative; display: grid; justify-items: center; gap: 20px; padding-top: 24px; }
.sun { position: absolute; top: 40px; left: 50%; width: min(400px, 96vw); aspect-ratio: 1; border-radius: 50%; background: var(--pumpkin); translate: -50% 0; }
.demo-phone { position: relative; z-index: 1; width: min(230px, 58vw); rotate: -3deg; }

.controls { position: relative; z-index: 3; display: grid; gap: 14px; width: min(400px, 100%); font-weight: 700; }
.controls label { display: grid; gap: 6px; }
.controls .input { border-color: transparent; color: var(--ink); }
.picks { display: flex; justify-content: space-between; gap: 8px; }
.picks button { flex: 1; max-width: 58px; aspect-ratio: 1; padding: 0; border: 3px solid #fff; border-radius: 16px; overflow: hidden; transition: transform 220ms var(--spring), border-color 150ms ease; }
.picks button:hover { transform: translateY(-5px) rotate(-3deg); }
.picks .active { border-color: var(--pumpkin); transform: scale(1.1); }

.float { position: absolute; z-index: 2; pointer-events: none; transition: translate 300ms ease-out; }
.float img { width: 100%; }
.sonic { top: 0; left: -8px; width: 27vw; max-width: 170px; rotate: -8deg; translate: calc(var(--mx) * -34px) calc(var(--my) * -34px); }
.stitch { top: 300px; right: -4px; width: 27vw; max-width: 165px; rotate: 6deg; translate: calc(var(--mx) * 28px) calc(var(--my) * 28px); }
.aranha-salto { top: 30px; right: -14px; width: 32vw; max-width: 230px; translate: calc(var(--mx) * -50px) calc(var(--my) * -26px); }
.mcqueen { top: 330px; left: -10px; width: 30vw; max-width: 190px; rotate: -5deg; translate: calc(var(--mx) * 40px) calc(var(--my) * 18px); }
.branca-de-neve { display: none; }

@media (min-width: 1000px) {
  .brand { --logo-height: 60px; }
  .scene {
    grid-template: 'intro form' auto 'demo form' 1fr / minmax(0, 1fr) minmax(400px, 470px);
    column-gap: clamp(24px, 4vw, 70px);
    row-gap: 6px;
    padding: 30px clamp(28px, 4vw, 70px);
  }

  .intro h1 { max-width: 14ch; font-size: clamp(2.9rem, 4.6vw, 4.8rem); }
  .intro p { max-width: 24rem; }
  .demo { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; justify-items: start; gap: 30px; padding: 0; }
  .demo-phone { grid-column: 2; grid-row: 1; justify-self: center; width: min(250px, 38vh); margin-top: -90px; }
  .controls { grid-column: 1; grid-row: 1; align-self: center; width: min(360px, 100%); }
  .sun { top: auto; bottom: -16%; left: 75%; width: min(470px, 72vh); }
  .sonic { top: -170px; left: auto; right: 0; width: 11vw; }
  .aranha-salto { top: 34%; right: -9%; width: 13vw; }
  .stitch { top: auto; bottom: 0; right: 1%; width: 10vw; }
  .mcqueen { top: auto; bottom: -8px; left: 44%; width: 12vw; }
  .branca-de-neve { display: block; top: auto; bottom: 0; left: -10px; width: 8vw; max-width: 120px; rotate: -7deg; translate: calc(var(--mx) * -20px) 0; }
}

@media (min-width: 1000px) and (max-width: 1260px) {
  .intro p { max-width: 14rem; }
  .picks { display: grid; grid-template-columns: repeat(3, 58px); justify-content: start; gap: 10px 12px; }
}

@media (min-width: 1000px) and (max-height: 760px) {
  .branca-de-neve { display: none; }
}
</style>
