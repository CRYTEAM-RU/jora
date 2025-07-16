<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Дневник</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="padding: 24px;">
        <div style="display: flex; gap: 16px; margin-bottom: 16px; align-items: center;">
          <n-date-picker v-model:value="filters.dateRange" type="daterange" placeholder="Период" style="width: 220px;" />
          <n-select v-model:value="filters.subject" :options="subjectOptions" placeholder="Предмет" style="width: 180px;" clearable />
          <n-button @click="applyFilters" secondary>Применить</n-button>
          <n-button @click="resetFilters" quaternary>Сбросить</n-button>
        </div>
        <n-form v-if="canCreateHomework" :model="hwForm" style="margin-bottom: 24px;" @submit.prevent="createHomework">
          <n-form-item label="Класс">
            <n-select v-model:value="hwForm.classId" :options="classOptions" placeholder="Выберите класс" />
          </n-form-item>
          <n-form-item label="Предмет">
            <n-input v-model:value="hwForm.subject" placeholder="Введите предмет" />
          </n-form-item>
          <n-form-item label="Дата сдачи">
            <n-date-picker v-model:value="hwForm.dueDate" type="date" placeholder="Выберите дату" />
          </n-form-item>
          <n-form-item label="Заголовок">
            <n-input v-model:value="hwForm.title" placeholder="Краткое задание" />
          </n-form-item>
          <n-form-item label="Описание">
            <n-input v-model:value="hwForm.description" type="textarea" placeholder="Описание задания" />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" attr-type="submit" :loading="hwLoading">Создать задание</n-button>
          </n-form-item>
        </n-form>
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <n-alert v-if="isParent" type="info">Дневник для родителей пока в разработке</n-alert>
        <n-data-table
          :columns="columns"
          :data="filteredRows"
          :loading="loading"
          :bordered="false"
          style="margin-top: 16px;"
        />
        <div v-if="!loading && !filteredRows.length" style="text-align:center; color:#888; margin-top:32px;">
          Нет данных для отображения
        </div>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NAlert, NDataTable, NForm, NFormItem, NInput, NButton, NSelect, NDatePicker } from 'naive-ui';

const userStore = useUserStore();
const rows = ref<any[]>([]);
const loading = ref(false);
const error = ref('');

const isTeacher = computed(() => userStore.role === 'teacher');
const canCreateHomework = computed(() => ['teacher', 'admin', 'superadmin'].includes(userStore.role));
const isParent = computed(() => userStore.role === 'parent');
const isAdmin = computed(() => userStore.role === 'admin' || userStore.role === 'superadmin');

// Форма для создания домашки
const hwForm = ref<{ classId: string; subject: string; dueDate: number | null; title: string; description: string }>({ classId: '', subject: '', dueDate: null, title: '', description: '' });
const hwLoading = ref(false);
const classOptions = ref<any[]>([]);

const columns = [
  { title: 'Дата', key: 'date' },
  { title: 'Предмет', key: 'subject' },
  { title: 'Оценка', key: 'grade' },
  { title: 'Домашнее задание', key: 'homework' },
];

const filters = ref<{ dateRange: [number, number] | null; subject: string }>({ dateRange: null, subject: '' });
const subjectOptions = ref<any[]>([]);

const filteredRows = computed(() => {
  let data = rows.value;
  if (filters.value.dateRange && filters.value.dateRange.length === 2) {
    const [start, end] = filters.value.dateRange;
    data = data.filter(r => {
      const d = new Date(r.date).getTime();
      return d >= start && d <= end;
    });
  }
  if (filters.value.subject) {
    data = data.filter(r => r.subject === filters.value.subject);
  }
  return data;
});

function applyFilters() {
  // Фильтрация происходит реактивно через computed
}
function resetFilters() {
  filters.value = { dateRange: null, subject: '' };
}

async function fetchDiary() {
  loading.value = true;
  error.value = '';
  try {
    if (isTeacher.value) {
      // Получаем свои классы
      const classesRes = await fetch('/api/classes/my', {
        headers: { Authorization: 'Bearer ' + userStore.token },
      });
      if (!classesRes.ok) throw new Error('Ошибка загрузки классов');
      const myClasses = await classesRes.json();
      classOptions.value = myClasses.map((c: any) => ({ label: c.name, value: c.id }));
      // Получаем домашки по каждому классу
      let allRows: any[] = [];
      for (const c of myClasses) {
        const hwRes = await fetch(`/api/homework/by-class/${c.id}`, {
          headers: { Authorization: 'Bearer ' + userStore.token },
        });
        if (!hwRes.ok) continue;
        const homeworks = await hwRes.json();
        allRows = allRows.concat(homeworks.map((h: any) => ({
          date: h.dueDate,
          subject: h.subject,
          grade: '',
          homework: h.title,
        })));
      }
      rows.value = allRows;
      subjectOptions.value = Array.from(new Set(rows.value.map((r: any) => r.subject))).map(s => ({ label: s, value: s }));
    } else if (isAdmin.value) {
      // Для админа/суперадмина — показываем все домашки
      const hwRes = await fetch('/api/homework', {
        headers: { Authorization: 'Bearer ' + userStore.token },
      });
      if (!hwRes.ok) throw new Error('Ошибка загрузки домашки');
      const homeworks = await hwRes.json();
      rows.value = homeworks.map((h: any) => ({
        date: h.dueDate,
        subject: h.subject,
        grade: '',
        homework: h.title,
      }));
      subjectOptions.value = Array.from(new Set(rows.value.map((r: any) => r.subject))).map(s => ({ label: s, value: s }));
    } else if (isParent.value) {
      // Для родителя — пока заглушка
      rows.value = [];
      subjectOptions.value = [];
    } else {
      // Для ученика — как было
      const gradesRes = await fetch('/api/grades', {
        headers: { Authorization: 'Bearer ' + userStore.token },
      });
      if (!gradesRes.ok) throw new Error('Ошибка загрузки оценок');
      const grades = await gradesRes.json();
      const hwRes = await fetch('/api/homework', {
        headers: { Authorization: 'Bearer ' + userStore.token },
      });
      if (!hwRes.ok) throw new Error('Ошибка загрузки домашки');
      const homework = await hwRes.json();
      rows.value = grades.map((g: any) => ({
        date: g.date,
        subject: g.subject,
        grade: g.value,
        homework: (homework.find((h: any) => h.dueDate === g.date && h.subject === g.subject)?.title) || '',
      }));
      subjectOptions.value = Array.from(new Set(grades.map((g: any) => g.subject))).map(s => ({ label: s, value: s }));
    }
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    loading.value = false;
  }
}

async function fetchClasses() {
  // Получаем список классов для учителя
  const res = await fetch('/api/classes', {
    headers: { Authorization: 'Bearer ' + userStore.token },
  });
  if (res.ok) {
    const classes = await res.json();
    classOptions.value = classes.map((c: any) => ({ label: c.name, value: c.id }));
  }
}

async function createHomework() {
  hwLoading.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/homework', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + userStore.token,
      },
      body: JSON.stringify({
        classId: hwForm.value.classId,
        subject: hwForm.value.subject,
        dueDate: hwForm.value.dueDate ? new Date(hwForm.value.dueDate).toISOString().slice(0, 10) : null,
        title: hwForm.value.title,
        description: hwForm.value.description,
      }),
    });
    if (!res.ok) throw new Error('Ошибка создания задания');
    hwForm.value = { classId: '', subject: '', dueDate: null, title: '', description: '' };
    await fetchDiary();
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    hwLoading.value = false;
  }
}

onMounted(() => {
  fetchDiary();
  if (isTeacher.value) fetchClasses();
});
</script> 