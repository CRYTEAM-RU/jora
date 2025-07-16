<template>
  <n-layout style="min-height: 100vh; background: var(--n-color);">
    <n-layout-header bordered>
      <h2 style="font-weight: 700; font-size: 2rem; letter-spacing: 1px;">Электронный дневник</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 480px; margin: 60px auto; padding: 32px; background: var(--n-card-color); border-radius: 18px; box-shadow: 0 4px 24px #0001; text-align: center;">
        <h3 style="font-size: 1.5rem; margin-bottom: 16px;">Добро пожаловать!</h3>
        <p style="color: #888; font-size: 1.1rem; margin-bottom: 32px;">
          Современный электронный дневник для школы: расписание, оценки, домашние задания, новости и сообщения. Удобно для учеников, родителей, учителей и администрации.
        </p>
        <div style="display: flex; flex-direction: column; gap: 18px; margin-top: 24px;">
          <n-button type="primary" size="large" block @click="goLogin">Войти</n-button>
          <n-button type="default" size="large" block @click="goRegister">Регистрация</n-button>
        </div>
        <div style="margin-top: 32px; color: #aaa; font-size: 0.95rem;">
          <span>Вход — для зарегистрированных пользователей.<br>Регистрация — только по коду, выданному школой.</span>
        </div>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router';
import { NLayout, NLayoutHeader, NLayoutContent, NButton } from 'naive-ui';

const router = useRouter();
function goLogin() {
  router.push('/login');
}
function goRegister() {
  router.push('/register');
}
</script> 