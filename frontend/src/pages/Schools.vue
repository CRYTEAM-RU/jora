<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Школы</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 800px; margin: 40px auto;">
        <div v-if="role === 'superadmin'" style="margin-bottom: 24px;">
          <n-form :model="newSchool" @submit.prevent="addSchool">
            <n-form-item label="Название школы">
              <n-input v-model:value="newSchool.name" placeholder="Название" />
            </n-form-item>
            <n-form-item label="Адрес">
              <n-input v-model:value="newSchool.address" placeholder="Адрес" />
            </n-form-item>
            <n-form-item>
              <n-button type="primary" attr-type="submit">Добавить школу</n-button>
            </n-form-item>
          </n-form>
        </div>
        <n-list bordered>
          <n-list-item v-for="school in schools" :key="school.id">
            <div style="font-size: 1.2em; font-weight: bold;">{{ school.name }}</div>
            <div style="color: #888; font-size: 0.95em; margin-bottom: 4px;">{{ school.address }}</div>
            <div v-if="role === 'superadmin'">
              <n-button size="small" @click="removeSchool(school.id)" type="error">Удалить</n-button>
            </div>
          </n-list-item>
        </n-list>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NForm, NFormItem, NInput, NButton, NList, NListItem } from 'naive-ui';

const userStore = useUserStore();
const role = userStore.role;
const schools = ref<any[]>([]);
const newSchool = ref({ name: '', address: '' });

async function fetchSchools() {
  const res = await fetch('/api/schools', {
    headers: { Authorization: 'Bearer ' + userStore.token },
  });
  schools.value = await res.json();
}

async function addSchool() {
  if (!newSchool.value.name) return;
  await fetch('/api/schools', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + userStore.token },
    body: JSON.stringify(newSchool.value),
  });
  newSchool.value.name = '';
  newSchool.value.address = '';
  fetchSchools();
}

async function removeSchool(id: number) {
  await fetch(`/api/schools/${id}`, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + userStore.token },
  });
  fetchSchools();
}

onMounted(fetchSchools);
</script> 