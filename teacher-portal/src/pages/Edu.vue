<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Учителя школ</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 900px; margin: 40px auto;">
        <n-list bordered>
          <n-list-item v-for="school in schools" :key="school.id">
            <div style="font-size: 1.2em; font-weight: bold;">{{ school.name }}</div>
            <div style="color: #888; font-size: 0.95em; margin-bottom: 4px;">{{ school.address }}</div>
            <n-button size="small" @click="viewTeachers(school)">Показать учителей</n-button>
            <n-modal v-model:show="school.showTeachers" preset="dialog" title="Учителя школы" style="min-width: 400px;">
              <ul>
                <li v-for="teacher in school.teachers" :key="teacher.id">{{ teacher.fullName || teacher.username }}</li>
              </ul>
              <div v-if="!school.teachers.length" style="color: #888;">Нет учителей</div>
            </n-modal>
          </n-list-item>
        </n-list>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NList, NListItem, NButton, NModal } from 'naive-ui';

const userStore = useUserStore();
const schools = ref<any[]>([]);

async function fetchSchools() {
  const res = await fetch('/api/schools', {
    headers: { Authorization: 'Bearer ' + userStore.token },
  });
  schools.value = (await res.json()).map((s: any) => ({ ...s, showTeachers: false, teachers: [] }));
}

async function viewTeachers(school: any) {
  if (!school.teachers.length) {
    const res = await fetch(`/api/schools/${school.id}/teachers`, {
      headers: { Authorization: 'Bearer ' + userStore.token },
    });
    school.teachers = await res.json();
  }
  school.showTeachers = true;
}

onMounted(fetchSchools);
</script> 