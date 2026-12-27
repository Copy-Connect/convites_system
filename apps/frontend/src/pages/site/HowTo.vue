<template>
  <article class="site-body">
    <header class="site-intro">
      <PageTrail />
      <h1 class="title">Como fazer um convite de aniversário digital</h1>
      <p class="lede">Um convite digital é uma página com os dados da festa que abre por um link. O convidado vê tudo no celular, sem instalar nada, e responde ali mesmo.</p>
    </header>
    <section class="reading">
      <h2 class="title-sm">1. Junte as informações da festa</h2>
      <p>Antes de escolher o visual, tenha em mãos:</p>
      <ul>
        <li>nome e idade de quem faz aniversário;</li>
        <li>dia, hora de início e, em festa infantil, hora de término;</li>
        <li>endereço completo e um ponto de referência;</li>
        <li>até quando a pessoa deve confirmar.</li>
      </ul>
    </section>
    <section class="reading">
      <h2 class="title-sm">2. Escolha um tema que combine com a festa</h2>
      <p>O tema adianta o clima: um <RouterLink class="link" to="/convites/aniversario-adulto/churrasco-do-patrao">convite de churrasco</RouterLink> já avisa que a roupa é leve, e uma <RouterLink class="link" to="/convites/infantil-evangelico/arca-de-noe">Arca de Noé</RouterLink> conta que a festa é de criança. Se a decoração já está decidida, siga as mesmas cores. Veja todos os <RouterLink class="link" to="/convites">temas de convite</RouterLink>.</p>
    </section>
    <section class="reading">
      <h2 class="title-sm">3. Escreva pouco</h2>
      <p>Quem recebe quer saber quem, quando e onde. Uma frase simpática basta. Se faltar ideia, há <RouterLink class="link" to="/frases-para-convite-de-aniversario">frases prontas para convite</RouterLink> infantil, adulto e evangélico.</p>
    </section>
    <section class="reading">
      <h2 class="title-sm">4. Envie com antecedência</h2>
      <p>Para uma festa em casa, duas a três semanas costumam bastar. Se houver viagem, feriado ou buffet com número fechado de pessoas, avise com um mês ou mais. Mandar o link para cada pessoa traz mais respostas do que soltar no grupo, onde a mensagem se perde.</p>
    </section>
    <section class="reading">
      <h2 class="title-sm">5. Acompanhe a confirmação de presença</h2>
      <p>Peça a resposta até uma semana antes, que é quando se fecha comida e bebida. No ConviPlay, o convidado toca em “vou” ou “não vou” e diz quem vai junto. Você vê a lista com os nomes e as idades e sabe quantas crianças e quantos adultos esperar.</p>
    </section>
    <section class="reading">
      <h2 class="title-sm">Convite digital ou impresso?</h2>
      <p>O impresso vira lembrança. O digital chega na hora, leva o mapa e recebe a resposta. Se o horário mudar, você corrige no convite e o link continua o mesmo. Muita gente imprime alguns para os avós e manda o link para os outros.</p>
    </section>
    <StartCta title="Faça o seu agora" />
  </article>
</template>

<script setup lang="ts">
import PageTrail from '@/components/site/PageTrail.vue';
import StartCta from '@/components/site/StartCta.vue';
import '@/components/site/site.css';
</script>
