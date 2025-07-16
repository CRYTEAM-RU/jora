import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '');
  const profile = ref<any>(null);
  const role = ref<string>('');

  function setToken(newToken: string) {
    token.value = newToken;
    localStorage.setItem('token', newToken);
  }

  function clearToken() {
    token.value = '';
    localStorage.removeItem('token');
  }

  function setProfile(data: any) {
    profile.value = data;
    role.value = data?.role || '';
  }

  function logout() {
    clearToken();
    profile.value = null;
    role.value = '';
  }

  return { token, profile, role, setToken, clearToken, setProfile, logout };
}); 