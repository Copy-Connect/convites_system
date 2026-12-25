import { onUnmounted, ref } from 'vue';
import { getSuperheroTheme } from '@/invites/superheroes/themes';

/** Toca um trecho da música do tema, uma por vez. */
export function useThemeMusic() {
  const playingSlug = ref('');
  const message = ref('');
  let audio: HTMLAudioElement | null = null;

  function stop() {
    audio?.pause();
    audio = null;
    playingSlug.value = '';
  }

  async function toggle(slug: string) {
    const wasPlaying = playingSlug.value === slug;
    stop();
    message.value = '';
    if (wasPlaying) {
      return;
    }

    const current = new Audio(getSuperheroTheme(slug).musicUrl);
    current.volume = 0.5;
    current.addEventListener('ended', stop);
    audio = current;
    playingSlug.value = slug;

    try {
      await current.play();
    } catch {
      // Ao trocar de música, o play anterior também é rejeitado: só o atual importa.
      if (audio === current) {
        stop();
        message.value = 'A música deste tema ainda não está disponível.';
      }
    }
  }

  onUnmounted(stop);

  return { playingSlug, message, toggle, stop };
}
