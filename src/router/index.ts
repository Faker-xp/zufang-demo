import { createRouter, createWebHistory } from 'vue-router';

// 路由懒加载
const HomePage = () => import('@/pages/HomePage.vue');
const PropertyDetailPage = () => import('@/pages/PropertyDetailPage.vue');
const SignUpPage = () => import('@/pages/SignUpPage.vue');
const SignInPage = () => import('@/pages/SignInPage.vue');
const ProfilePage = () => import('@/pages/ProfilePage.vue');
const HostDashboardPage = () => import('@/pages/HostDashboardPage.vue');

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: { title: 'Home' }
  },
  {
    path: '/properties/:id',
    name: 'PropertyDetail',
    component: PropertyDetailPage,
    props: true,
    meta: { title: 'Property Detail' }
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUpPage,
    meta: { title: 'Sign Up', requiresGuest: true }
  },
  {
    path: '/signin',
    name: 'SignIn',
    component: SignInPage,
    meta: { title: 'Sign In', requiresGuest: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfilePage,
    meta: { title: 'Profile', requiresAuth: true }
  },
  {
    path: '/host/dashboard',
    name: 'HostDashboard',
    component: HostDashboardPage,
    meta: { title: 'Host Dashboard', requiresAuth: true, requiresHost: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_, __, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

// 路由守卫
router.beforeEach((to, _, next) => {
  // 这里需要从 Pinna store 中获取认证状态
  // 暂时跳过认证检查，后续实现 Pinna store 后再添加
  const isAuthenticated = false;
  const isHost = false;

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - Localhost` : 'Localhost';

  // 验证路由权限
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'SignIn' });
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next({ name: 'Home' });
  } else if (to.meta.requiresHost && !isHost) {
    next({ name: 'Home' });
  } else {
    next();
  }
});

export default router;
