<template>
  <n-layout>
    <n-layout-header bordered>
      <h2>Профиль пользователя</h2>
    </n-layout-header>
    <n-layout-content>
      <div style="max-width: 400px; margin: 40px auto;">
        <n-alert type="info" title="Профиль">
          Здесь будут настройки профиля, смена темы и другие персональные данные.
        </n-alert>
      </div>
    </n-layout-content>
  </n-layout>
</template>
<script setup lang="ts">
import { NLayout, NLayoutHeader, NLayoutContent, NAlert } from 'naive-ui';
</script> 