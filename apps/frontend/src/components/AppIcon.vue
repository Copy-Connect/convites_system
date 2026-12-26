<template>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      :d="paths[name]"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup lang="ts">
const paths = {
  home: 'M3 11 12 4l9 7M6 9.5V20h12V9.5M10 20v-6h4v6',
  invites: 'M3 6h18v12H3ZM3 7l9 7 9-7',
  themes: 'M4 4h7v7H4ZM13 4h7v7h-7ZM4 13h7v7H4ZM16.500 13v7M13 16.500h7',
  plus: 'M12 5v14M5 12h14',
  search: 'm20 20-4.500-4.500M17 10.500a6.500 6.500 0 1 1-13 0 6.500 6.500 0 0 1 13 0Z',
  play: 'M8 5v14l11-7Z',
  stop: 'M7 7h10v10H7Z',
  check: 'm5 12.500 4.500 4.500L19 7.500',
  copy: 'M9 9h11v11H9ZM5 15H4V4h11v1',
  logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  back: 'M19 12H5M11 6l-6 6 6 6',
  close: 'M6 6l12 12M18 6 6 18',
  wish: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 8.500l1.200 2.300 2.300 1.200-2.300 1.200L12 15.500l-1.200-2.300L8.500 12l2.300-1.200Z',
  chat: 'M4 5h16v11H10l-5 4v-4H4Z',
  chevron: 'm6 9 6 6 6-6',
  print: 'M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7Z',
  download: 'M12 4v11M7 10.500l5 5 5-5M4 20h16',
  phone: 'M7 3h10v18H7ZM11 18h2',
} as const;

defineProps<{ name: keyof typeof paths }>();
</script>

<style scoped>
.icon { width: 1.25em; height: 1.25em; flex: none; }
</style>
