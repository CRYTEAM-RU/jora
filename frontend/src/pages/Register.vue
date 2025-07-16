<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Регистрация</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 400px; margin: 40px auto;">
        <n-alert type="info" title="Регистрация по коду">
          Для регистрации используйте код, выданный учителем или администратором школы.
        </n-alert>
        <n-form>
          <n-form-item label="Код регистрации">
            <n-input placeholder="Введите код" />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" block>Продолжить</n-button>
          </n-form-item>
        </n-form>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { NLayout, NLayoutHeader, NLayoutContent, NForm, NFormItem, NInput, NButton, NAlert } from 'naive-ui';
</script> 