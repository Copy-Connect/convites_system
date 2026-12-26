<template>
  <section class="themes">
    <header>
      <h1 class="title">Escolha o tema da festa</h1>
      <p class="lede">
        Cada tema tem fundo, letra, botão e música próprios. Toque em um para ver.
        <RouterLink class="link" :to="{ name: 'theme-requests' }">Não achou o seu? Peça aqui.</RouterLink>
      </p>
    </header>

    <ThemePicker v-model="slug" />

    <aside class="stage" aria-live="polite">
      <div class="stage-phone"><InvitePhone :theme-slug="slug" name="Alice" :age="7" /></div>
      <div class="stage-copy">
        <h2 class="title-sm">{{ getSuperheroTheme(slug).name }}</h2>
        <button class="btn btn-soft" type="button" @click="music.toggle(slug)">
          <AppIcon :name="music.playingSlug.value === slug ? 'stop' : 'play'" />
          {{ music.playingSlug.value === slug ? 'Parar música' : 'Ouvir música' }}
        </button>
        <RouterLink class="btn btn-primary" :to="{ name: 'orders-new', query: { tema: slug } }">
          Usar este tema
        </RouterLink>
        <p v-if="music.message.value" class="music-note">{{ music.message.value }}</p>
      </div>
    </aside>
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import AppIcon from '@/components/AppIcon.vue';
import InvitePhone from '@/components/InvitePhone.vue';
import ThemePicker from '@/components/ThemePicker.vue';
import { useThemeMusic } from '@/composables/useThemeMusic';
import { defaultSuperheroThemeSlug } from '@/invites/superheroes/catalog';
import { getSuperheroTheme } from '@/invites/superheroes/themes';

const slug = ref<string>(defaultSuperheroThemeSlug);
const music = useThemeMusic();

watch(slug, () => {
  music.stop();
  music.message.value = '';
});
</script>

<style scoped>
.themes { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 24px 40px; align-items: start; }
header { grid-column: 1 / -1; display: grid; gap: 8px; }
.stage { position: sticky; top: 92px; display: grid; justify-items: center; gap: 18px; padding: 26px 24px; border-radius: 32px; color: #fff; background: var(--grape-700); }
.stage-phone { width: min(210px, 30vh); }
.stage-copy { display: grid; gap: 14px; width: 100%; text-align: center; }
.stage .btn-primary { --edge: var(--pumpkin-edge); }
.stage .btn-soft { --edge: var(--grape-300); }
.music-note { margin: 0; }

@media (max-width: 860px) {
  .themes { grid-template-columns: minmax(0, 1fr); }
  .stage { position: fixed; z-index: 10; top: auto; right: 10px; bottom: calc(80px + env(safe-area-inset-bottom)); left: 10px; grid-template-columns: 76px minmax(0, 1fr); gap: 16px; padding: 12px 14px; border-radius: 24px; }
  .typing .stage { display: none; }
  .stage-phone { width: 76px; }
  .stage-copy { grid-template-columns: 1fr 1fr; align-content: center; gap: 12px 9px; text-align: left; }
  .stage-copy h2, .music-note { grid-column: 1 / -1; }
  .stage-copy .btn { padding: 0.4rem; font-size: 0.92rem; line-height: 1.2; }
  .stage-copy .btn svg { display: none; }
}
</style>
