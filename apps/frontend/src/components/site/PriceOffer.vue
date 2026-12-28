<template>
  <section class="offer" aria-labelledby="offer-title">
    <div class="deal">
      <h2 id="offer-title">O convite completo por</h2>
      <p class="price"><small>R$</small> {{ INVITE_PRICE.whole }}<sup>,{{ INVITE_PRICE.cents }}</sup></p>
      <p class="once">Um pagamento só. Sem mensalidade e sem taxa por convidado.</p>
    </div>
    <div class="included">
      <ul>
        <li v-for="item in items" :key="item"><AppIcon name="check" />{{ item }}</li>
      </ul>
      <p class="math">Em uma festa com 50 convidados, sai por menos de 20 centavos por pessoa.</p>
      <RouterLink class="btn" :to="{ name: 'orders-new' }">Quero o meu por {{ INVITE_PRICE.label }}</RouterLink>
      <p class="safe">Monte e veja a prévia de graça. Você só paga se gostar.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue';
import { superheroThemeOptions } from '@/invites/superheroes/catalog';
import { INVITE_PRICE } from '@/site/price';

const items = [
  `Qualquer um dos ${superheroThemeOptions.length} temas, com música`,
  'Confirmação de presença de até 500 convidados',
  'Endereço com mapa',
  'Lista de presentes, sem repetidos',
  'Foto e nome do aniversariante na abertura',
];
</script>

<style scoped>
.offer { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 24px 56px; align-items: center; padding: clamp(26px, 4.5vw, 56px); border-radius: 36px; color: var(--ink); background: var(--pumpkin); }
h2 { margin: 0; font: 600 clamp(1.5rem, 1.2rem + 1.2vw, 2.1rem) / 1.1 var(--font-display); }
.price { display: flex; align-items: flex-start; margin: 6px 0 10px; font: 700 clamp(7.5rem, 4.5rem + 11vw, 13.5rem) / 0.86 var(--font-display); letter-spacing: -0.03em; white-space: nowrap; }
.price small, .price sup { font-size: 0.34em; line-height: 1; letter-spacing: 0; }
.price small { margin: 0.22em 0.2em 0 0; }
.price sup { margin: 0.12em 0 0 0.12em; font-size: 0.46em; vertical-align: baseline; }
.once { margin: 0; max-width: 28ch; font-size: 1.15rem; font-weight: 650; }
.included { display: grid; justify-items: start; gap: 18px; }
ul { display: grid; gap: 11px; margin: 0; padding: 0; list-style: none; font-size: 1.12rem; font-weight: 650; line-height: 1.3; }
li { display: flex; gap: 11px; }
.math { margin: 0; }
.btn { --face: var(--grape-900); --edge: var(--grape-950); min-height: 58px; padding-inline: 1.7rem; font-size: 1.12rem; color: #fff; }
.btn:hover:not(:disabled) { --face: var(--grape-700); }
.safe { margin: 4px 0 0; font-weight: 600; }
@media (max-width: 800px) {
  .offer { grid-template-columns: minmax(0, 1fr); border-radius: 30px; }
  .btn { width: 100%; }
}
</style>
