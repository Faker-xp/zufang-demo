<template>
  <div class="app">
    <!-- 导航栏 -->
    <header class="navbar">
      <div class="container">
        <div class="navbar-content">
          <!-- Logo -->
          <router-link to="/" class="navbar-logo">
            <span class="logo-text">{{ langStore.t.logo.name }}</span>
          </router-link>

          <!-- 导航链接 -->
          <nav class="navbar-links">
            <router-link to="/" class="nav-link">{{ langStore.t.nav.home }}</router-link>
            <router-link to="/stays" class="nav-link">{{ langStore.t.nav.stays }}</router-link>
            <router-link to="/host" class="nav-link">{{ langStore.t.nav.becomeHost }}</router-link>
          </nav>

          <!-- 右侧菜单 -->
          <div class="navbar-right">
            <!-- 语言选择 -->
            <div class="navbar-lang">
              <button class="lang-btn" @click="toggleLang">
                {{ langStore.currentLang === 'en' ? '中文' : 'English' }}
              </button>
            </div>

            <!-- 用户菜单 -->
            <div class="navbar-user">
            <template v-if="authStore.isAuthenticated">
              <router-link to="/profile" class="user-menu">
                <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" :alt="authStore.user.name" class="user-avatar" />
                <span v-else class="user-avatar-placeholder">{{ getInitials(authStore.user?.name) }}</span>
              </router-link>
            </template>
            <template v-else>
              <router-link to="/signin" class="nav-button">{{ langStore.t.nav.signIn }}</router-link>
              <router-link to="/signup" class="nav-button primary">{{ langStore.t.nav.signUp }}</router-link>
            </template>
          </div>
          </div>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-column">
            <h3 class="footer-title">{{ langStore.t.footer.support }}</h3>
            <ul class="footer-links">
              <li><a href="#">{{ langStore.t.footer.helpCentre }}</a></li>
              <li><a href="#">{{ langStore.t.footer.airCover }}</a></li>
              <li><a href="#">{{ langStore.t.footer.discrimination }}</a></li>
              <li><a href="#">{{ langStore.t.footer.disabilities }}</a></li>
              <li><a href="#">{{ langStore.t.footer.cancellation }}</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h3 class="footer-title">{{ langStore.t.footer.hosting }}</h3>
            <ul class="footer-links">
              <li><a href="#">{{ langStore.t.footer.localHome }}</a></li>
              <li><a href="#">{{ langStore.t.footer.coverForHosts }}</a></li>
              <li><a href="#">{{ langStore.t.footer.resources }}</a></li>
              <li><a href="#">{{ langStore.t.footer.community }}</a></li>
              <li><a href="#">{{ langStore.t.footer.responsibly }}</a></li>
            </ul>
          </div>

          <div class="footer-column">
            <h3 class="footer-title">{{ langStore.t.footer.company }}</h3>
            <ul class="footer-links">
              <li><a href="#">{{ langStore.t.footer.newsroom }}</a></li>
              <li><a href="#">{{ langStore.t.footer.newFeatures }}</a></li>
              <li><a href="#">{{ langStore.t.footer.careers }}</a></li>
              <li><a href="#">{{ langStore.t.footer.investors }}</a></li>
              <li><a href="#">{{ langStore.t.footer.giftCards }}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="copyright">{{ langStore.t.footer.copyright }}</p>
          <div class="footer-legal">
            <a href="#" class="legal-link">{{ langStore.t.footer.privacy }}</a>
            <a href="#" class="legal-link">{{ langStore.t.footer.terms }}</a>
            <a href="#" class="legal-link">{{ langStore.t.footer.contact }}</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/authStore';
import { useLangStore } from './stores/langStore';

const authStore = useAuthStore();
const langStore = useLangStore();

// 切换语言
function toggleLang() {
  langStore.toggleLang();
}

// 获取用户姓名首字母作为占位符
function getInitials(name?: string) {
  if (!name) return 'U';
  return name.split(' ').map(word => word[0]).join('').toUpperCase();
}
</script>

<style lang="scss" scoped>
@import './styles/variables.scss';

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

// 导航栏样式
.navbar {
  background-color: var(--white);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 50;

  .navbar-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-md) 0;

    .navbar-right {
      display: flex;
      align-items: center;
    }
  }

  .navbar-logo {
    font-size: var(--font-size-xl);
    font-weight: 700;
    color: var(--text-color);
    text-decoration: none;
  }

  .logo-text {
    font-weight: 700;
    font-size: var(--font-size-xl);
  }

  .navbar-links {
    display: flex;
    gap: var(--spacing-lg);

    .nav-link {
      color: var(--text-color);
      text-decoration: none;
      font-size: var(--font-size-sm);
      font-weight: 500;
      transition: color var(--transition-fast);

      &:hover {
        color: var(--primary-color);
      }

      &.router-link-active {
        color: var(--primary-color);
        font-weight: 600;
      }
    }
  }

  .navbar-lang {
    margin-right: var(--spacing-md);

    .lang-btn {
      padding: var(--spacing-sm) var(--spacing-md);
      border-radius: var(--border-radius-md);
      border: 1px solid var(--border-color);
      background-color: var(--white);
      font-size: var(--font-size-sm);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);

      &:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
    }
  }

  .navbar-user {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);

    .nav-button {
      padding: var(--spacing-sm) var(--spacing-md);
      border-radius: var(--border-radius-md);
      font-size: var(--font-size-sm);
      font-weight: 500;
      text-decoration: none;
      transition: all var(--transition-fast);

      &.primary {
        background-color: var(--primary-color);
        color: var(--white);

        &:hover {
          background-color: var(--primary-color-dark);
        }
      }

      &:not(.primary) {
        color: var(--text-color);

        &:hover {
          background-color: var(--background-gray);
        }
      }
    }

    .user-menu {
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .user-avatar-placeholder {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: var(--primary-color);
      color: var(--white);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: var(--font-size-sm);
    }
  }
}

// 主内容区样式
.main-content {
  flex: 1;
  padding: var(--spacing-lg) 0;
}

// 页脚样式
.footer {
  background-color: var(--background-gray);
  padding: var(--spacing-3xl) 0;
  margin-top: var(--spacing-4xl);

  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-2xl);
    margin-bottom: var(--spacing-2xl);
  }

  .footer-column {
    .footer-title {
      font-size: var(--font-size-lg);
      font-weight: 600;
      margin-bottom: var(--spacing-lg);
      color: var(--text-color);
    }

    .footer-links {
      list-style: none;

      li {
        margin-bottom: var(--spacing-md);

        a {
          color: var(--text-color-secondary);
          text-decoration: none;
          font-size: var(--font-size-sm);
          transition: color var(--transition-fast);

          &:hover {
            color: var(--primary-color);
          }
        }
      }
    }
  }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: var(--spacing-xl);
    border-top: 1px solid var(--border-color);

    .copyright {
      font-size: var(--font-size-xs);
      color: var(--text-color-secondary);
    }

    .footer-legal {
      display: flex;
      gap: var(--spacing-lg);

      .legal-link {
        font-size: var(--font-size-xs);
        color: var(--text-color-secondary);
        text-decoration: none;

        &:hover {
          color: var(--primary-color);
        }
      }
    }
  }
}

// 路由过渡动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-normal);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

// 响应式样式
@media (max-width: 768px) {
  .navbar {
    .navbar-content {
      .navbar-links {
        display: none;
      }
    }
  }

  .footer {
    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-md);
    }
  }
}
</style>
