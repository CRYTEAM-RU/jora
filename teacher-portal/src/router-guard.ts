import { useUserStore } from './store/user';
import type { Router } from 'vue-router';

export function setupRouterGuard(router: Router) {
  router.beforeEach((to, from, next) => {
    const userStore = useUserStore();
    const publicPages = ['/', '/login', '/register'];
    const onlyGuestPages = ['/login', '/register'];
    const authRequired = !publicPages.includes(to.path);
    const isAuth = !!userStore.token;

    // Если требуется авторизация, а пользователя нет — на главную
    if (authRequired && !isAuth) {
      next('/');
    // Если пользователь авторизован и идёт на /login или /register — сразу в дневник
    } else if (isAuth && onlyGuestPages.includes(to.path)) {
      next('/diary');
    } else {
      next();
    }
  });
} 