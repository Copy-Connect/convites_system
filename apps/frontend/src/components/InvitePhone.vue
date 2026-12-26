<template>
  <figure class="phone" :class="{ still }" role="img" :aria-label="label">
    <div class="screen" inert>
      <Transition name="swap">
        <div :key="theme.slug" class="invite" :style="style">
          <span class="eyebrow">{{ theme.copy.entryEyebrow }}</span>
          <div class="heading">
            <h3 :key="displayName" v-fit-heading>{{ displayName }}</h3>
          </div>
          <p v-if="when" class="when">{{ when }}</p>
          <p v-if="age">{{ theme.copy.age(age) }}</p>
          <p v-else>Você foi convidado para a minha festa!</p>
          <img v-if="photo" class="photo" :src="photo" alt="" />
          <HeroButton class="button" :theme="theme" tabindex="-1" />
        </div>
      </Transition>
    </div>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import HeroButton from '@/invites/superheroes/buttons/HeroButton.vue';
import { vFitHeading } from '@/invites/superheroes/fitHeading';
import { getSuperheroTheme } from '@/invites/superheroes/themes';
import { getThemePreview } from '@/utils/artwork';
import '@/invites/superheroes/superhero-fonts.css';

const props = defineProps<{
  themeSlug?: string | null;
  name?: string;
  age?: number | null;
  photo?: string;
  /** Data já escrita por extenso. */
  when?: string;
  /** Pausa as animações, para listas com vários celulares. */
  still?: boolean;
}>();

const theme = computed(() => getSuperheroTheme(props.themeSlug));
const displayName = computed(() => props.name?.trim() || 'Seu nome');
const label = computed(() => `Prévia do convite de ${displayName.value}, tema ${theme.value.name}`);
const style = computed(() => ({
  '--theme-font': theme.value.fontFamily,
  '--theme-glow': theme.value.glow,
  '--theme-highlight': theme.value.highlight,
  '--theme-line': theme.value.line,
  '--theme-overlay': theme.value.overlay,
  '--photo-radius': theme.value.photoRadius,
  backgroundImage: `url('${getThemePreview(theme.value.slug)}')`,
}));
</script>

<style scoped>
.phone {
  width: 100%;
  margin: 0;
  padding: 3.4%;
  aspect-ratio: 9 / 18;
  border-radius: 13% / 6.5%;
  background: var(--grape-950);
  box-shadow: 0 0 0 3px #fff, 0 22px 40px -14px rgba(20, 4, 45, 0.6);
}

.screen {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: 10.5% / 5%;
  background: #000;
  container-type: inline-size;
}

.invite {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  justify-items: center;
  gap: 2.6cqw;
  /* Como no convite: tudo no alto, e os personagens livres embaixo. */
  padding: 5cqw 7cqw 84cqw;
  color: #fff;
  text-align: center;
  background-position: center;
  background-size: cover;
  isolation: isolate;
}

.invite::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--theme-overlay);
  opacity: var(--invite-overlay-opacity, 0.62);
}

.eyebrow {
  padding: 1.6cqw 4cqw;
  border: 1px solid var(--theme-line);
  border-radius: 999px;
  font-size: 3.9cqw;
  font-weight: 700;
  color: var(--theme-highlight);
  background: rgba(0, 0, 0, 0.5);
}

.heading { width: 100%; }

h3 {
  margin: 0;
  font-family: var(--theme-font);
  font-size: 13cqw;
  font-weight: 400;
  line-height: 1.1;
  text-wrap: balance;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.75);
}

p { margin: 0; max-width: 24ch; font-size: 4.8cqw; line-height: 1.3; text-shadow: 0 1px 6px #000; }
p.when { font-weight: 800; text-wrap: balance; }
.when::first-letter { text-transform: uppercase; }
.photo { order: -1; width: 32cqw; aspect-ratio: 1; object-fit: cover; border: 3px solid #fff; border-radius: var(--photo-radius); }
.button { width: 66%; padding: 0; background: none; }

.still :deep(.hb-svg *) { animation-play-state: paused; }

.swap-enter-active { transition: clip-path 520ms cubic-bezier(0.65, 0, 0.2, 1); z-index: 1; }
.swap-enter-from { clip-path: circle(0% at 50% 60%); }
.swap-enter-to { clip-path: circle(130% at 50% 60%); }
.swap-leave-active { transition: opacity 520ms linear; }
.swap-leave-to { opacity: 0.99; }
</style>
