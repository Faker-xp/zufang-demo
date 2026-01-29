import axios from 'axios';
import { useAuthStore } from '@/stores/authStore';

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    const token = authStore.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 处理错误响应
    const authStore = useAuthStore();
    if (error.response?.status === 401) {
      // 未授权，清除 token 并跳转到登录页
      authStore.logout();
      // 注意：这里不能直接使用 router.push，因为会造成循环依赖
      // 应该在组件中处理跳转逻辑
    }
    return Promise.reject(error);
  }
);

export default apiClient;
