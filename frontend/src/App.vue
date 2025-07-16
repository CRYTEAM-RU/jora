<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { NConfigProvider, NLayout, NLayoutHeader, NLayoutContent, NMenu, NSwitch, NButton, darkTheme, lightTheme } from 'naive-ui';
import { useThemeStore } from './store/theme';
import { useUserStore } from './store/user';

const router = useRouter();
const route = useRoute();
const themeStore = useThemeStore();
const userStore = useUserStore();
const theme = computed(() => (themeStore.isDark ? darkTheme : lightTheme));
const isSchoolPortal = computed(() => route.path.startsWith('/school/'));

const allMenuOptions = computed(() => {
  const base = [
    { label: 'Главная', key: '/' },
    { label: 'Дневник', key: '/diary' },
    { label: 'Расписание', key: '/schedule' },
    { label: 'Оценки', key: '/grades' },
    { label: 'Сообщения', key: '/messages' },
    { label: 'Новости', key: '/news' },
    { label: 'Профиль', key: '/profile' },
  ];
  if (userStore.role === 'teacher' || userStore.role === 'admin') {
    base.splice(1, 0, { label: 'Классы', key: '/classes' });
  }
  if (userStore.role === 'superadmin' || userStore.role === 'admin') {
    base.splice(1, 0, { label: 'Школы', key: '/schools' });
  }
  if (userStore.role === 'superadmin') {
    base.splice(2, 0, { label: 'Учителя школ', key: '/edu' });
  }
  return base;
});
const guestMenuOptions = [
  { label: 'Главная', key: '/' },
  { label: 'Профиль', key: '/profile' },
];

const menuOptions = computed(() => userStore.token ? allMenuOptions.value : guestMenuOptions);

const activeMenu = ref(route.path);
watch(() => route.path, (val) => { activeMenu.value = val; });

function onMenuSelect(key: string) {
  router.push(key);
}

function logout() {
  userStore.logout();
  router.push('/');
}
</script>
<template>
  <n-config-provider :theme="theme">
    <n-layout style="min-height: 100vh; background: var(--n-color);">
      <n-layout-header bordered>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div>
            <n-menu
              v-if="!isSchoolPortal"
              mode="horizontal"
              :options="menuOptions"
              :value="activeMenu"
              @update:value="onMenuSelect"
            />
            <n-menu
              v-else
              mode="horizontal"
              :options="[{ label: 'Главная', key: '/' }]"
              :value="activeMenu"
              @update:value="onMenuSelect"
            />
          </div>
          <div style="display: flex; align-items: center; gap: 16px;">
            <n-switch v-model:value="themeStore.isDark" :checked-value="true" :unchecked-value="false" size="large">
              <template #checked>🌙</template>
              <template #unchecked>☀️</template>
            </n-switch>
            <n-button v-if="userStore.token" size="small" @click="logout" secondary>Выйти</n-button>
          </div>
        </div>
      </n-layout-header>
      <n-layout-content>
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-config-provider>
</template>
<style>
body {
  margin: 0;
}
</style>
