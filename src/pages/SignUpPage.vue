<template>
  <div class="signup-page">
    <div class="container">
      <div class="signup-form-container">
        <div class="form-header">
          <h1>{{ t.signUp.title }}</h1>
          <p>{{ t.signUp.subtitle }}</p>
        </div>

        <form class="signup-form" @submit.prevent="handleSignUp">
          <div class="form-group">
            <label for="firstName">{{ t.signUp.firstName }}</label>
            <input
              type="text"
              id="firstName"
              v-model="formData.firstName"
              :placeholder="`${t.signUp.firstName}`"
              required
            />
          </div>

          <div class="form-group">
            <label for="lastName">{{ t.signUp.lastName }}</label>
            <input
              type="text"
              id="lastName"
              v-model="formData.lastName"
              :placeholder="`${t.signUp.lastName}`"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">{{ t.signUp.email }}</label>
            <input
              type="email"
              id="email"
              v-model="formData.email"
              :placeholder="`${t.signUp.email}`"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">{{ t.signUp.password }}</label>
            <input
              type="password"
              id="password"
              v-model="formData.password"
              :placeholder="`${t.signUp.password}`"
              required
            />
          </div>

          <div class="form-group">
            <label for="confirmPassword">{{ t.signUp.confirmPassword }}</label>
            <input
              type="password"
              id="confirmPassword"
              v-model="formData.confirmPassword"
              :placeholder="`${t.signUp.confirmPassword}`"
              required
            />
          </div>

          <div class="form-group checkbox">
            <input
              type="checkbox"
              id="terms"
              v-model="formData.terms"
              required
            />
            <label for="terms">
              {{ t.signUp.terms }} <a href="#">{{ t.signUp.termsLink }}</a> {{ t.signUp.terms }} <a href="#">{{ t.signUp.privacyLink }}</a>
            </label>
          </div>

          <button
            type="submit"
            class="signup-btn"
            :disabled="isLoading"
          >
            {{ isLoading ? t.signUp.signingUp : t.signUp.signUp }}
          </button>
        </form>

        <div class="form-footer">
          <p>{{ t.signUp.haveAccount }} <router-link to="/signin">{{ t.signUp.signIn }}</router-link></p>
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
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false
});

const handleSignUp = async () => {
  if (formData.value.password !== formData.value.confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  if (!formData.value.terms) {
    alert('Please agree to the Terms and Conditions');
    return;
  }

  isLoading.value = true;

  try {
    await authStore.signUp({
      firstName: formData.value.firstName,
      lastName: formData.value.lastName,
      email: formData.value.email,
      password: formData.value.password
    });

    // 注册成功后跳转到首页
    router.push('/');
  } catch (error) {
    console.error('Sign up error:', error);
    alert('Failed to sign up. Please try again.');
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.signup-page {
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

  .signup-form-container {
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

    .signup-form {
      .form-group {
        margin-bottom: 1.5rem;

        &.checkbox {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;

          input {
            margin-top: 0.25rem;
          }

          label {
            flex: 1;
            font-size: 0.875rem;
            color: var(--text-color-secondary);
            text-align: left;

            a {
              color: var(--primary-color);
              text-decoration: none;

              &:hover {
                text-decoration: underline;
              }
            }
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

      .signup-btn {
        width: 100%;
        padding: 0.75rem;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s;
        margin-top: 1rem;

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
    }

    .form-footer {
      text-align: center;
      margin-top: 2rem;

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
