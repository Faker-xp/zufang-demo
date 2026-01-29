<template>
  <div class="signin-page">
    <div class="container">
      <div class="signin-form-container">
        <div class="form-header">
          <h1>{{ t.signIn.title }}</h1>
          <p>{{ t.signIn.subtitle }}</p>
        </div>

        <form class="signin-form" @submit.prevent="handleSignIn">
          <div class="form-group">
            <label for="email">{{ t.signIn.email }}</label>
            <input
              type="email"
              id="email"
              v-model="formData.email"
              :placeholder="`${t.signIn.email}`"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">{{ t.signIn.password }}</label>
            <input
              type="password"
              id="password"
              v-model="formData.password"
              :placeholder="`${t.signIn.password}`"
              required
            />
          </div>

          <div class="form-group checkbox">
            <input
              type="checkbox"
              id="remember"
              v-model="formData.remember"
            />
            <label for="remember">{{ t.signIn.remember }}</label>
          </div>

          <div class="form-actions">
            <button
              type="submit"
              class="signin-btn"
              :disabled="isLoading"
            >
              {{ isLoading ? t.signIn.signingIn : t.signIn.signIn }}
            </button>
            <a href="#" class="forgot-password">{{ t.signIn.forgotPassword }}</a>
          </div>
        </form>

        <div class="divider">
          <span>{{ t.signIn.or }}</span>
        </div>

        <div class="social-login">
          <button class="social-btn google">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path>
              <path d="M22 12c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2z"></path>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            </svg>
            {{ t.signIn.google }}
          </button>

          <button class="social-btn facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
            {{ t.signIn.facebook }}
          </button>
        </div>

        <div class="form-footer">
          <p>{{ t.signIn.noAccount }} <router-link to="/signup">{{ t.signIn.signUp }}</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useLangStore } from '@/stores/langStore';

const router = useRouter();
const authStore = useAuthStore();
const langStore = useLangStore();
const { t } = langStore;

const isLoading = ref(false);
const formData = ref({
  email: '',
  password: '',
  remember: false
});

const handleSignIn = async () => {
  isLoading.value = true;

  try {
    await authStore.signIn({
      email: formData.value.email,
      password: formData.value.password,
      remember: formData.value.remember
    });

    // 登录成功后跳转到首页
    router.push('/');
  } catch (error) {
    console.error('Sign in error:', error);
    alert('Failed to sign in. Please check your credentials and try again.');
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.signin-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--background-light);
  padding: 2rem;

  .container {
    max-width: 480px;
    width: 100%;
  }

  .signin-form-container {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    padding: 3rem;

    @media (max-width: 768px) {
      padding: 2rem;
    }

    .form-header {
      text-align: center;
      margin-bottom: 3rem;

      h1 {
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 1rem;
        color: var(--text-color);
      }

      p {
        font-size: 1rem;
        color: var(--text-color-secondary);
      }
    }

    .signin-form {
      .form-group {
        margin-bottom: 1.5rem;

        &.checkbox {
          display: flex;
          align-items: center;
          gap: 0.75rem;

          input {
            margin-top: 0;
          }

          label {
            font-size: 0.875rem;
            color: var(--text-color-secondary);
            text-align: left;
          }
        }

        label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--text-color);
        }

        input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-size: 1rem;

          &:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          }

          &:invalid {
            border-color: var(--error-color);
          }
        }
      }

      .form-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;

        .signin-btn {
          padding: 0.75rem 2rem;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;

          &:hover:not(:disabled) {
            background: var(--primary-color-dark);
          }

          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          &:active {
            transform: translateY(1px);
          }
        }

        .forgot-password {
          font-size: 0.875rem;
          color: var(--primary-color);
          text-decoration: none;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }

    .divider {
      position: relative;
      text-align: center;
      margin: 2rem 0;

      &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: var(--border-color);
        transform: translateY(-50%);
      }

      span {
        position: relative;
        background: white;
        padding: 0 1rem;
        font-size: 0.875rem;
        color: var(--text-color-secondary);
      }
    }

    .social-login {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2rem;

      .social-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        padding: 0.75rem;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        background: white;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          border-color: var(--primary-color);
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
        }

        &.google {
          color: #ea4335;
          border-color: #ea4335;

          &:hover {
            background: rgba(234, 67, 53, 0.05);
          }
        }

        &.facebook {
          color: #3b5998;
          border-color: #3b5998;

          &:hover {
            background: rgba(59, 89, 152, 0.05);
          }
        }
      }
    }

    .form-footer {
      text-align: center;

      p {
        font-size: 0.875rem;
        color: var(--text-color-secondary);

        a {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 500;

          &:hover {
            text-decoration: underline;
          }
        }
      }
    }
  }
}
</style>
