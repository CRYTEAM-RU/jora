import { createApp } from 'vue';
import App from './App.vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';
import { routes } from './routes';
import { createDiscreteApi, darkTheme, lightTheme, NConfigProvider } from 'naive-ui';
import { setupRouterGuard } from './router-guard';
import { useUserStore } from './store/user';

const pinia = createPinia();
const router = createRouter({
  history: createWebHistory(),
  routes,
});

setupRouterGuard(router);

const app = createApp(App);
app.use(pinia);
app.use(router);

// Автоматическая подгрузка профиля при наличии токена
const userStore = useUserStore();
if (userStore.token && !userStore.profile) {
  fetch('/api/me', {
    headers: { Authorization: 'Bearer ' + userStore.token },
  })
    .then(res => {
      if (!res.ok) throw new Error('Unauthorized');
      return res.json();
    })
    .then(data => userStore.setProfile(data))
    .catch(() => userStore.logout());
}

app.mount('#app');
