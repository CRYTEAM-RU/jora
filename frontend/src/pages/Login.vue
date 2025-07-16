<template>
  <n-layout style="min-height: 100vh; background: var(--n-color);">
    <n-layout-header bordered>
      <h2>Вход в электронный дневник</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 400px; margin: 40px auto;">
        <n-form :model="form" @submit.prevent="onLogin">
          <n-form-item label="Логин">
            <n-input v-model:value="form.username" placeholder="Введите логин" />
          </n-form-item>
          <n-form-item label="Пароль">
            <n-input v-model:value="form.password" type="password" placeholder="Введите пароль" />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" block attr-type="submit" :loading="loading">Войти</n-button>
          </n-form-item>
          <n-form-item v-if="error">
            <n-alert type="error">{{ error }}</n-alert>
          </n-form-item>
        </n-form>
        <n-divider>или</n-divider>
        <n-button block secondary @click="onGosuslugi">Войти через Госуслуги</n-button>
        <n-divider>Тестовые пользователи</n-divider>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <n-button @click="fillTest('student')" tertiary>Ученик</n-button>
          <n-button @click="fillTest('parent')" tertiary>Родитель</n-button>
          <n-button @click="fillTest('teacher')" tertiary>Учитель</n-button>
          <n-button @click="fillTest('admin')" tertiary>Учитель-администратор</n-button>
          <n-button @click="fillTest('guest')" tertiary>Гость</n-button>
          <n-button @click="fillTest('methodist')" tertiary>Методист</n-button>
          <n-button @click="fillTest('headteacher')" tertiary>Завуч</n-button>
          <n-button @click="fillTest('superadmin')" tertiary>Суперадмин</n-button>
        </div>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NForm, NFormItem, NInput, NButton, NDivider, NAlert } from 'naive-ui';

const router = useRouter();
const userStore = useUserStore();
const form = ref({ username: '', password: '' });
const loading = ref(false);
const error = ref('');

const testUsers = {
  student: { username: 'student', password: 'student123' },
  parent: { username: 'parent', password: 'parent123' },
  teacher: { username: 'teacher', password: 'teacher123' },
  admin: { username: 'admin', password: 'admin123' },
  guest: { username: 'guest', password: 'guest123' },
  methodist: { username: 'methodist', password: 'methodist123' },
  headteacher: { username: 'headteacher', password: 'head123' },
  superadmin: { username: 'superadmin', password: 'super123' },
};

function fillTest(role: 'student' | 'parent' | 'teacher' | 'admin' | 'guest' | 'methodist' | 'headteacher' | 'superadmin') {
  form.value.username = testUsers[role].username;
  form.value.password = testUsers[role].password;
}

async function onLogin() {
  error.value = '';
  loading.value = true;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value),
    });
    if (!res.ok) throw new Error('Неверный логин или пароль');
    const data = await res.json();
    userStore.setToken(data.access_token);
    // Получаем профиль
    const profileRes = await fetch('/api/me', {
      headers: { Authorization: 'Bearer ' + data.access_token },
    });
    userStore.setProfile(await profileRes.json());
    router.push('/diary');
  } catch (e: any) {
    error.value = e.message || 'Ошибка авторизации';
  } finally {
    loading.value = false;
  }
}

function onGosuslugi() {
  window.location.href = 'https://esia.gosuslugi.ru/login/';
}
</script>
