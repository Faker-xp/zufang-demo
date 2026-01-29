// 用户类型定义
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isHost: boolean;
  joinedAt: string;
  lastLogin?: string;
  phoneNumber?: string;
  address?: string;
  bio?: string;
  socialAccounts?: {
    google?: string;
    facebook?: string;
    apple?: string;
  };
  preferences?: {
    language?: string;
    currency?: string;
    notifications?: boolean;
  };
}

// 登录凭证类型
export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

// 注册数据类型
export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// 社交登录数据类型
export interface SocialLoginData {
  provider: 'google' | 'facebook' | 'apple';
  token: string;
}

// 认证响应类型
export interface AuthResponse {
  user: User;
  token: string;
}

// 个人资料更新类型
export interface ProfileUpdateData {
  name?: string;
  avatar?: string;
  phoneNumber?: string;
  address?: string;
  bio?: string;
  preferences?: {
    language?: string;
    currency?: string;
    notifications?: boolean;
  };
}
