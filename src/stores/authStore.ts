import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService } from '@/services/authService';
import type { User, LoginCredentials, RegisterData } from '@/types/user';

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const isAuthenticated = computed(() => !!token.value);
  const isHost = computed(() => user.value?.isHost || false);

  // Actions
  async function signIn(credentials: LoginCredentials) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.login(credentials);
      token.value = response.token;
      user.value = response.user;
      localStorage.setItem('token', response.token);
      return response;
    } catch (err: any) {
      error.value = err.message || 'Sign in failed';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function signUp(data: RegisterData) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.register(data);
      token.value = response.token;
      user.value = response.user;
      localStorage.setItem('token', response.token);
      return response;
    } catch (err: any) {
      error.value = err.message || 'Sign up failed';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  async function socialLogin(provider: string, socialToken: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.socialLogin(provider, socialToken);
      token.value = response.token;
      user.value = response.user;
      localStorage.setItem('token', response.token);
      return response;
    } catch (err: any) {
      error.value = err.message || 'Social login failed';
      throw err;
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
  }

  async function fetchUser() {
    if (!token.value) return;
    loading.value = true;
    error.value = null;
    try {
      const response = await authService.getProfile();
      user.value = response.user;
      return response;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch user';
      logout();
      throw err;
    } finally {
      loading.value = false;
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isHost,
    signIn,
    signUp,
    socialLogin,
    logout,
    fetchUser
  };
});
