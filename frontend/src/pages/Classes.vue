<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Классы</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 800px; margin: 40px auto;">
        <div v-if="role === 'admin'" style="margin-bottom: 24px;">
          <n-form :model="newClass" @submit.prevent="addClass">
            <n-form-item label="Название класса">
              <n-input v-model:value="newClass.name" placeholder="Например, 7А" />
            </n-form-item>
            <n-form-item label="Классный руководитель">
              <n-input v-model:value="newClass.homeroomTeacher" placeholder="ФИО руководителя" />
            </n-form-item>
            <n-form-item>
              <n-button type="primary" attr-type="submit">Добавить класс</n-button>
            </n-form-item>
          </n-form>
        </div>
        <n-list bordered>
          <n-list-item v-for="classItem in filteredClasses" :key="classItem.id">
            <div style="font-size: 1.2em; font-weight: bold;">{{ classItem.name }}</div>
            <div style="color: #888; font-size: 0.95em; margin-bottom: 4px;">
              Классный руководитель: {{ classItem.homeroomTeacher || '—' }}
            </div>
            <div v-if="role === 'teacher'">
              <n-button size="small" @click="viewLessons(classItem)">Мои уроки с этим классом</n-button>
            </div>
          </n-list-item>
        </n-list>
        <n-modal v-model:show="showLessons" preset="dialog" title="Мои уроки" style="min-width: 400px;">
          <div v-if="selectedClass">
            <div style="font-weight: bold; margin-bottom: 8px;">Класс: {{ selectedClass.name }}</div>
            <ul>
              <li v-for="lesson in lessons" :key="lesson.id">{{ lesson.subject }} — {{ lesson.date }}</li>
            </ul>
            <div v-if="!lessons.length" style="color: #888;">Нет уроков с этим классом</div>
          </div>
        </n-modal>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useUserStore } from '../store/user';
import { NLayout, NLayoutHeader, NLayoutContent, NForm, NFormItem, NInput, NButton, NList, NListItem, NModal } from 'naive-ui';

const userStore = useUserStore();
const role = userStore.role;
const classes = ref<any[]>([]);
const lessons = ref<any[]>([]);
const showLessons = ref(false);
const selectedClass = ref<any>(null);
const newClass = ref({ name: '', homeroomTeacher: '' });

const filteredClasses = computed(() => {
  if (role === 'admin') return classes.value;
  if (role === 'teacher') {
    // Показываем только те классы, где есть уроки у учителя
    return classes.value.filter(c => c.teacherIds?.includes(userStore.profile?.id));
  }
  return [];
});

async function fetchClasses() {
  // TODO: заменить на реальный API
  // Пример данных:
  classes.value = [
    { id: 1, name: '7А', homeroomTeacher: 'Иванова И.И.', teacherIds: [2, 3] },
    { id: 2, name: '8Б', homeroomTeacher: 'Петров П.П.', teacherIds: [2] },
  ];
}

async function addClass() {
  // TODO: заменить на реальный API
  if (!newClass.value.name) return;
  classes.value.push({
    id: Date.now(),
    name: newClass.value.name,
    homeroomTeacher: newClass.value.homeroomTeacher,
    teacherIds: [],
  });
  newClass.value.name = '';
  newClass.value.homeroomTeacher = '';
}

function viewLessons(classItem: any) {
  selectedClass.value = classItem;
  // TODO: заменить на реальный API
  lessons.value = [
    { id: 1, subject: 'Математика', date: '2024-05-01' },
    { id: 2, subject: 'Физика', date: '2024-05-03' },
  ];
  showLessons.value = true;
}

onMounted(fetchClasses);
</script> 