<template>
  <footer class="site-footer">
    <div class="inner">
      <section v-if="faq" class="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" class="title-sm">Perguntas frequentes</h2>
        <div class="questions">
          <details v-for="item in questions" :key="item.question" name="faq">
            <summary>{{ item.question }}<AppIcon name="chevron" /></summary>
            <p>
              {{ item.answer }}
              <RouterLink v-if="item.request" class="more" :to="{ name: 'theme-requests' }">Pedir um tema</RouterLink>
            </p>
          </details>
        </div>
      </section>

      <section class="support" aria-labelledby="support-title">
        <h2 id="support-title" class="title-sm">Precisa de ajuda?</h2>
        <p>Fale com o suporte pelo WhatsApp ou por e-mail.</p>
        <a class="btn btn-primary" :href="buildSupportUrl()" target="_blank" rel="noopener">
          <AppIcon name="chat" />
          {{ SUPPORT_PHONE_LABEL }}
        </a>
        <a class="email" :href="`mailto:${SUPPORT_EMAIL}`">{{ SUPPORT_EMAIL }}</a>
      </section>

      <nav v-if="siteLinks" class="links" aria-label="Páginas do site">
        <RouterLink to="/convites">Temas de convite</RouterLink>
        <RouterLink v-for="group in siteGroups" :key="group.id" :to="`/convites/${group.id}`">Convite de {{ group.search }}</RouterLink>
        <RouterLink to="/frases-para-convite-de-aniversario">Frases para convite</RouterLink>
        <RouterLink to="/como-fazer-convite-digital">Como fazer convite digital</RouterLink>
      </nav>

      <p class="legal">© {{ new Date().getFullYear() }} ConviPlay</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import AppIcon from './AppIcon.vue';
import { siteGroups } from '@/site/content';
import { INVITE_PRICE } from '@/site/price';
import { buildSupportUrl, SUPPORT_EMAIL, SUPPORT_PHONE_LABEL } from '@/utils/support';

withDefaults(defineProps<{ faq?: boolean; siteLinks?: boolean }>(), { faq: true });

const questions: Array<{ question: string; answer: string; request?: boolean }> = [
  {
    question: 'Quanto custa?',
    answer: `${INVITE_PRICE.label} por convite, em um pagamento só, com qualquer tema. Montar e ver a prévia é de graça.`,
  },
  {
    question: 'Como faço um convite?',
    answer: 'Crie sua conta, escolha o tema, preencha os dados da festa e veja a prévia. Você só paga quando estiver do seu jeito.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'Pix, cartão ou boleto, em um ambiente de pagamento seguro. É sempre à vista, e o ConviPlay não guarda os dados do seu cartão.',
  },
  {
    question: 'Quando recebo o link do convite?',
    answer: 'Assim que o pagamento é confirmado. Pix e cartão costumam levar instantes; o boleto pode levar alguns dias úteis.',
  },
  {
    question: 'Os convidados precisam de conta ou aplicativo?',
    answer: 'Não. Eles abrem o link no celular ou no computador, confirmam presença e escolhem um presente da lista.',
  },
  {
    question: 'Posso mudar o convite depois de pronto?',
    answer: 'A data, o horário e a lista de presentes você muda na página do convite, e o link continua o mesmo. Para outros dados, fale com o suporte.',
  },
  {
    question: 'Esqueci minha senha. O que eu faço?',
    answer: 'Na tela de entrada, toque em “Esqueci minha senha”. Você recebe um link por e-mail para criar uma nova.',
  },
  {
    question: 'Não achei o personagem que eu quero. E agora?',
    answer: 'Peça o tema para a gente. Se o pedido for aprovado, ele estará no site em até 48 horas.',
    request: true,
  },
];
</script>

<style scoped>
.site-footer { color: #e6defe; background: var(--grape-900); }
.inner { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 28px clamp(28px, 6vw, 88px); width: min(1240px, 100%); margin: 0 auto; padding: 44px 24px 28px; }
.title-sm { color: #fff; }
.questions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 0 32px; align-items: start; margin-top: 10px; }
details { border-bottom: 1px solid #5a3f8c; }
summary { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-height: 52px; padding: 8px 0; font-weight: 650; line-height: 1.3; color: #fff; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary:hover { color: var(--sun); }
summary .icon { transition: transform 200ms ease; }
details[open] summary .icon { transform: rotate(180deg); }
details p { margin: 0 0 16px; }
.more { font-weight: 700; color: var(--sun); text-decoration: underline; text-underline-offset: 3px; }
.support { display: grid; align-content: start; justify-items: start; gap: 12px; }
.support p { margin: 0; }
.email { display: inline-flex; align-items: center; min-height: 44px; font-weight: 650; color: #fff; text-decoration: underline; text-underline-offset: 3px; }
.email:hover { color: var(--sun); }
.links { grid-column: 1 / -1; order: 1; display: flex; flex-wrap: wrap; gap: 0 26px; }
.links a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.links a:hover { color: var(--sun); }
.legal { order: 2;  grid-column: 1 / -1; margin: 0; padding-top: 8px; font-size: 0.9rem; color: #b9a6de; }

@media (max-width: 860px) {
  .inner { grid-template-columns: minmax(0, 1fr); padding: 34px 18px 24px; }
}
</style>
