<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Расписание</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="padding: 24px;">
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <n-data-table
          :columns="columns"
          :data="schedule"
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
const schedule = ref<any[]>([]);
const loading = ref(false);
const error = ref('');

const columns = [
  { title: 'Дата', key: 'date' },
  { title: 'Время', key: 'time' },
  { title: 'Предмет', key: 'subject' },
  { title: 'Учитель', key: 'teacherName' },
  { title: 'Кабинет', key: 'room' },
];

async function fetchSchedule() {
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/schedule', {
      headers: { Authorization: 'Bearer ' + userStore.token },
    });
    if (!res.ok) throw new Error('Ошибка загрузки расписания');
    const data = await res.json();
    schedule.value = data.map((s: any) => ({
      ...s,
      time: `${s.startTime} - ${s.endTime}`,
      teacherName: s.teacher?.fullName || '',
    }));
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    loading.value = false;
  }
}

onMounted(fetchSchedule);
</script> 