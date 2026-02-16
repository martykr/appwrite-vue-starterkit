import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/auth/RegisterView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/reset-password',
      name: 'reset-request',
      component: () => import('@/views/auth/ResetRequestView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/reset-password/confirm',
      name: 'reset-confirm',
      component: () => import('@/views/auth/ResetConfirmView.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/verify',
      name: 'verify',
      component: () => import('@/views/auth/VerifyRequiredView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('@/views/AccountView.vue'),
      meta: { requiresAuth: true}
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('@/views/blog/BlogListView.vue'),
    },
    {
      path: '/blog/create',
      name: 'blog-create',
      component: () => import('@/views/blog/BlogCreateView.vue'),
      meta: { requiresAuth: true, requiresVerified: true }
    },
    {
      path: '/blog/:id',
      name: 'blog-post',
      component: () => import('@/views/blog/BlogPostView.vue'),
    },
    {
      path: '/blog/:id/edit',
      name: 'blog-edit',
      component: () => import('@/views/blog/BlogEditView.vue'),
      meta: { requiresAuth: true, requiresVerified: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue')
    }
  ]
});

// Middleware
router.beforeEach(async (to, _from, next) => {

  const authStore = useAuthStore();

  // Wait for Pinia to check the session state in Appwrite (initialization)
  if (authStore.loading) {
    await authStore.init();
  }

  const isLoggedIn = authStore.isLoggedIn;

  // 1a. If the route requires authentication and user is not logged in
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'login' });
  } 
  // 1b. If the route requires verification and user is logged in but not verified
  else if (to.meta.requiresVerified && isLoggedIn && !(authStore.user as any)?.emailVerification) {
    next({ name: 'verify' });
  }
  // 2. If user is logged in and tries to access login/registration pages
  else if (to.meta.guestOnly && isLoggedIn) {
    next({ name: 'home' });
  } 
  // 3. In any other case - allow navigation
  else {
    next();
  }
});

export default router;