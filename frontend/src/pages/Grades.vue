<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Оценки</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="padding: 24px;">
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <n-data-table
          :columns="columns"
          :data="grades"
          :loading="loading"
          :bordered="false"
          style="margin-top: 16px;"
        />
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NAlert, NDataTable } from 'naive-ui';

const userStore = useUserStore();
const grades = ref<any[]>([]);
const loading = ref(false);
const error = ref('');

const columns = [
  { title: 'Дата', key: 'date' },
  { title: 'Предмет', key: 'subject' },
  { title: 'Оценка', key: 'value' },
  { title: 'Учитель', key: 'teacherName' },
  { title: 'Комментарий', key: 'comment' },
];

async function fetchGrades() {
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/grades', {
      headers: { Authorization: 'Bearer ' + userStore.token },
    });
    if (!res.ok) throw new Error('Ошибка загрузки оценок');
    const data = await res.json();
    grades.value = data.map((g: any) => ({
      ...g,
      teacherName: g.teacher?.fullName || '',
    }));
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchGrades);
</script> 