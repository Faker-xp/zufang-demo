<template>
  <div class="profile-page">
    <div class="container">
      <div class="profile-header">
        <h1>{{ t.profile.title }}</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      <div class="profile-content">
        <div class="profile-sidebar">
          <div class="user-info">
            <div class="user-avatar">
              <img :src="user?.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20placeholder&image_size=square'" :alt="user?.name" />
            </div>
            <div class="user-details">
              <h3>{{ user?.name }}</h3>
              <p>{{ user?.email }}</p>
            </div>
          </div>

          <nav class="profile-nav">
            <ul>
              <li class="active">
                <a href="#">{{ t.profile.personalInfo }}</a>
              </li>
              <li>
                <a href="#">Bookings</a>
              </li>
              <li>
                <a href="#">{{ t.dashboard.reviews }}</a>
              </li>
              <li>
                <a href="#">{{ t.profile.notifications }}</a>
              </li>
              <li>
                <a href="#">{{ t.profile.payments }}</a>
              </li>
              <li>
                <a href="#">{{ t.profile.security }}</a>
              </li>
              <li>
                <button class="logout-btn" @click="handleLogout">{{ t.nav.signIn }}</button>
              </li>
            </ul>
          </nav>
        </div>

        <div class="profile-main">
          <div class="profile-section">
            <h2>{{ t.profile.personalInfo }}</h2>
            <form class="profile-form">
              <div class="form-group">
                <label for="name">Name</label>
                <input
                  type="text"
                  id="name"
                  v-model="profileData.name"
                  placeholder="Enter your name"
                />
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input
                  type="email"
                  id="email"
                  v-model="profileData.email"
                  placeholder="Enter your email"
                  disabled
                />
              </div>

              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  v-model="profileData.phoneNumber"
                  placeholder="Enter your phone number"
                />
              </div>

              <div class="form-group">
                <label for="address">Address</label>
                <input
                  type="text"
                  id="address"
                  v-model="profileData.address"
                  placeholder="Enter your address"
                />
              </div>

              <div class="form-actions">
                <button type="submit" class="save-btn">{{ t.profile.save }}</button>
                <button type="button" class="cancel-btn">{{ t.profile.cancel }}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useLangStore } from '@/stores/langStore';

const router = useRouter();
const authStore = useAuthStore();
const langStore = useLangStore();
const { t } = langStore;

const user = ref(authStore.user);
const profileData = ref({
  name: user.value?.name || '',
  email: user.value?.email || '',
  phoneNumber: user.value?.phoneNumber || '',
  address: user.value?.address || ''
});

const handleLogout = async () => {
  try {
    await authStore.logout();
    router.push('/signin');
  } catch (error) {
    console.error('Logout error:', error);
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/signin');
  }
});
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.profile-page {
  min-height: 100vh;
  background: var(--background-light);
  padding: 4rem 0;

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .profile-header {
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

  .profile-content {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 3rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .profile-sidebar {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    padding: 2rem;

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;

      .user-avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .user-details {
        h3 {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
          color: var(--text-color);
        }

        p {
          font-size: 0.875rem;
          color: var(--text-color-secondary);
        }
      }
    }

    .profile-nav {
      ul {
        list-style: none;

        li {
          margin-bottom: 0.5rem;

          &.active {
            a {
              background: var(--primary-color);
              color: white;
            }
          }

          a {
            display: block;
            padding: 0.75rem 1rem;
            border-radius: 8px;
            text-decoration: none;
            color: var(--text-color);
            transition: all 0.2s;

            &:hover {
              background: var(--background-light);
            }
          }

          .logout-btn {
            width: 100%;
            padding: 0.75rem 1rem;
            border: none;
            border-radius: 8px;
            background: var(--error-color);
            color: white;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s;

            &:hover {
              background: #d32f2f;
            }
          }
        }
      }
    }
  }

  .profile-main {
    .profile-section {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      padding: 2rem;

      h2 {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 2rem;
        color: var(--text-color);
      }

      .profile-form {
        .form-group {
          margin-bottom: 1.5rem;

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

            &:disabled {
              background: var(--background-light);
              cursor: not-allowed;
            }
          }
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;

          .save-btn {
            padding: 0.75rem 2rem;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s;

            &:hover {
              background: var(--primary-color-dark);
            }
          }

          .cancel-btn {
            padding: 0.75rem 2rem;
            background: white;
            color: var(--text-color);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;

            &:hover {
              background: var(--background-light);
            }
          }
        }
      }
    }
  }
}
</style>
