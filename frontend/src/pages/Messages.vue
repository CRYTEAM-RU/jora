<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Сообщения</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="padding: 24px;">
        <n-form :model="form" style="margin-bottom: 24px;" @submit.prevent="sendMessage">
          <n-form-item label="Получатель">
            <n-select v-model:value="form.recipientId" :options="recipientOptions" placeholder="Выберите получателя" />
          </n-form-item>
          <n-form-item label="Тема">
            <n-input v-model:value="form.subject" placeholder="Тема сообщения" />
          </n-form-item>
          <n-form-item label="Текст">
            <n-input v-model:value="form.text" type="textarea" placeholder="Введите текст сообщения" />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" attr-type="submit" :loading="sending">Отправить</n-button>
          </n-form-item>
        </n-form>
        <n-alert v-if="error" type="error">{{ error }}</n-alert>
        <n-data-table
          :columns="columns"
          :data="messages"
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
import { NLayout, NLayoutHeader, NLayoutContent, NAlert, NDataTable, NForm, NFormItem, NInput, NButton, NSelect } from 'naive-ui';

const userStore = useUserStore();
const messages = ref<any[]>([]);
const loading = ref(false);
const error = ref('');
const sending = ref(false);

const form = ref({ recipientId: '', subject: '', text: '' });
const recipientOptions = ref<any[]>([]);

const columns = [
  { title: 'Дата', key: 'sentAt' },
  { title: 'Тема', key: 'subject' },
  { title: 'Отправитель', key: 'senderName' },
  { title: 'Получатель', key: 'recipientName' },
  { title: 'Текст', key: 'text' },
  { title: 'Статус', key: 'read', render(row: any) { return row.read ? 'Прочитано' : 'Не прочитано'; } },
];

async function fetchMessages() {
  loading.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/messages', {
      headers: { Authorization: 'Bearer ' + userStore.token },
    });
    if (!res.ok) throw new Error('Ошибка загрузки сообщений');
    const data = await res.json();
    messages.value = data.map((m: any) => ({
      ...m,
      senderName: m.sender?.fullName || '',
      recipientName: m.recipient?.fullName || '',
    }));
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    loading.value = false;
  }
}

async function fetchRecipients() {
  // Для примера — получаем всех пользователей (можно фильтровать по ролям)
  const res = await fetch('/api/users', {
    headers: { Authorization: 'Bearer ' + userStore.token },
  });
  if (res.ok) {
    const users = await res.json();
    recipientOptions.value = users.filter((u: any) => u.id !== userStore.profile?.id).map((u: any) => ({
      label: u.fullName || u.username,
      value: u.id,
    }));
  }
}

async function sendMessage() {
  sending.value = true;
  error.value = '';
  try {
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + userStore.token,
      },
      body: JSON.stringify({
        recipientId: form.value.recipientId,
        subject: form.value.subject,
        text: form.value.text,
      }),
    });
    if (!res.ok) throw new Error('Ошибка отправки сообщения');
    form.value = { recipientId: '', subject: '', text: '' };
    await fetchMessages();
  } catch (e: any) {
    error.value = e.message || 'Ошибка';
  } finally {
    sending.value = false;
  }
}

onMounted(() => {
  fetchMessages();
  fetchRecipients();
});
</script> 