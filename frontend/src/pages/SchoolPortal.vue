<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Портал школы: {{ school?.name || code }}</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 900px; margin: 40px auto;">
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <div v-if="!school && !error" style="color:#888; text-align:center; margin:32px;">Загрузка...</div>
        <div v-if="school">
          <div style="margin-bottom: 24px; color:#888;">Адрес: {{ school.address }}</div>
          <h3>Классы</h3>
          <n-list bordered>
            <n-list-item v-for="classItem in classes" :key="classItem.id">
              <div style="font-size: 1.1em; font-weight: bold;">{{ classItem.name }}</div>
              <div style="color: #888; font-size: 0.95em; margin-bottom: 4px;">
                Классный руководитель: {{ classItem.homeroomTeacher || '—' }}
              </div>
            </n-list-item>
          </n-list>
          <h3 style="margin-top:32px;">Учителя</h3>
          <n-list bordered>
            <n-list-item v-for="teacher in teachers" :key="teacher.id">
              {{ teacher.fullName || teacher.username }}
            </n-list-item>
          </n-list>
        </div>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { NLayout, NLayoutHeader, NLayoutContent, NAlert, NList, NListItem } from 'naive-ui';

const route = useRoute();
const code = route.params.code as string;
const school = ref<any>(null);
const classes = ref<any[]>([]);
const teachers = ref<any[]>([]);
const error = ref('');

async function fetchData() {
  try {
    const schoolRes = await fetch(`/api/schools/code/${code}`);
    if (!schoolRes.ok) throw new Error('Школа не найдена');
    school.value = await schoolRes.json();
    const classesRes = await fetch(`/api/schools/code/${code}/classes`);
    classes.value = classesRes.ok ? await classesRes.json() : [];
    const teachersRes = await fetch(`/api/schools/code/${code}/teachers`);
    teachers.value = teachersRes.ok ? await teachersRes.json() : [];
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  }
}

onMounted(fetchData);
</script> 