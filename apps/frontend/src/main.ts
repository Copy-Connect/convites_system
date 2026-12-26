import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';
import { watchTyping } from './utils/typing';
import './assets/app.css';

watchTyping();

createApp(App).use(createPinia()).use(router).mount('#app');
