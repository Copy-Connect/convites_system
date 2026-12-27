<template>
  <main class="missing">
    <h1 class="title">Esta página não existe</h1>
    <p class="lede">O endereço pode ter sido digitado errado. Se você recebeu um convite, abra de novo o link da mensagem.</p>
    <RouterLink class="btn btn-primary" to="/">Ir para o início</RouterLink>
  </main>
</template>

<style scoped>
.missing { display: grid; justify-items: center; align-content: center; gap: 18px; min-height: 100dvh; padding: 24px; text-align: center; }
</style>
