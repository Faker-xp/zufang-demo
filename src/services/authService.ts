import apiClient from './api';
import type { User, LoginCredentials, RegisterData, AuthResponse, ProfileUpdateData } from '@/types/user';

export const authService = {
  // 用户登录
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient.post('/auth/login', credentials);
  },

  // 用户注册
  async register(data: RegisterData): Promise<AuthResponse> {
    return apiClient.post('/auth/register', data);
  },

  // 社交登录
  async socialLogin(provider: string, token: string): Promise<AuthResponse> {
    return apiClient.post('/auth/social', { provider, token });
  },

  // 获取个人资料
  async getProfile(): Promise<{ user: User }> {
    return apiClient.get('/users/profile');
  },

  // 更新个人资料
  async updateProfile(data: ProfileUpdateData): Promise<{ user: User }> {
    return apiClient.put('/users/profile', data);
  },

  // 刷新令牌
  async refreshToken(): Promise<{ token: string }> {
    return apiClient.post('/auth/refresh');
  },

  // 用户登出
  async logout(): Promise<{ message: string }> {
    return apiClient.post('/auth/logout');
  },

  // 忘记密码
  async forgotPassword(email: string): Promise<{ message: string }> {
    return apiClient.post('/auth/forgot-password', { email });
  },

  // 重置密码
  async resetPassword(token: string, password: string): Promise<{ message: string }> {
    return apiClient.post('/auth/reset-password', { token, password });
  }
};