<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Новости</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="padding: 24px; max-width: 700px; margin: 0 auto;">
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <n-spin :show="loading">
          <n-card v-for="news in newsList" :key="news.id" style="margin-bottom: 16px;">
            <template #header>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span>{{ news.title }}</span>
                <span style="font-size: 12px; color: #888;">{{ news.createdAt?.slice(0, 10) }}</span>
              </div>
            </template>
            <div style="margin-bottom: 8px; color: #888; font-size: 13px;">
              Автор: {{ news.author?.fullName || '—' }}
            </div>
            <div>{{ news.text }}</div>
          </n-card>
        </n-spin>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NAlert, NCard, NSpin } from 'naive-ui';

const userStore = useUserStore();
const newsList = ref<any[]>([]);
const loading = ref(false);
const error = ref('');

async function fetchNews() {
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/news', {
      headers: { Authorization: 'Bearer ' + userStore.token },
    });
    if (!res.ok) throw new Error('Ошибка загрузки новостей');
    newsList.value = await res.json();
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchNews);
</script> 