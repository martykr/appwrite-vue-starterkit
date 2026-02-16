<script setup>
import Header from '@/components/Header.vue'

import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();
</script>

<template>
  <Header />

  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Decorative background elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-slate-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-slate-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-slate-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-32">
        <div class="text-center">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200 mb-8">
            <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span class="text-sm font-medium text-slate-700">Built with Appwrite & Vue.js</span>
          </div>

          <!-- Main Heading -->
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Welcome to
            <span class="bg-linear-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              Appwrite StarterKit
            </span>
          </h1>

          <!-- Subtitle -->
          <p class="text-xl sm:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            A modern, production-ready starter template with authentication, blog, and user management. 
            Built with the latest web technologies.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <router-link
              v-if="!authStore.isLoggedIn"
              :to="{ name: 'register' }"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-slate-900/30"
            >
              Get Started
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </router-link>

            <router-link
              v-else
              :to="{ name: 'account' }"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold text-lg hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 shadow-xl shadow-slate-900/30"
            >
              Go to account
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </router-link>

            <router-link
              :to="{ name: 'blog' }"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-xl font-semibold text-lg hover:border-slate-900 hover:bg-slate-50 transition-all duration-200"
            >
              Explore Blog
            </router-link>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div class="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50">
              <div class="text-4xl font-bold text-slate-900 mb-2">100%</div>
              <div class="text-sm text-slate-600">Open Source</div>
            </div>
            <div class="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50">
              <div class="text-4xl font-bold text-slate-900 mb-2">⚡</div>
              <div class="text-sm text-slate-600">Lightning Fast</div>
            </div>
            <div class="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50">
              <div class="text-4xl font-bold text-slate-900 mb-2">🔒</div>
              <div class="text-sm text-slate-600">Secure by Default</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-slate-900 mb-4">Everything you need to start</h2>
          <p class="text-xl text-slate-600">Packed with features to build your next project</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Authentication</h3>
            <p class="text-slate-600">Complete auth system with login, register, password reset, and email verification.</p>
          </div>

          <!-- Feature 2 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Blog System example</h3>
            <p class="text-slate-600">Full-featured blog with create, edit, delete posts. Perfect for content creators.</p>
          </div>

          <!-- Feature 3 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Account settings</h3>
            <p class="text-slate-600">Manage your account, update your account settings and handle user data securely.</p>
          </div>

          <!-- Feature 4 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Modern UI</h3>
            <p class="text-slate-600">Clean, responsive design with Tailwind CSS. Looks great on all devices.</p>
          </div>

          <!-- Feature 5 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Secure</h3>
            <p class="text-slate-600">Built with security in mind. Protected routes and secure authentication flow.</p>
          </div>

          <!-- Feature 6 -->
          <div class="bg-linear-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-200">
            <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">Developer Friendly</h3>
            <p class="text-slate-600">Clean code, well organized, and easy to customize for your needs.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-linear-to-br from-slate-900 to-slate-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
        <p class="text-xl text-slate-300 mb-8">Join our community and start building amazing things today.</p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <router-link
            v-if="!authStore.isLoggedIn"
            :to="{ name: 'register' }"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-xl font-semibold text-lg hover:bg-slate-100 active:scale-[0.98] transition-all duration-200 shadow-xl"
          >
            Create Account
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </router-link>

          <router-link
            v-if="!authStore.isLoggedIn"
            :to="{ name: 'login' }"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-200"
          >
            Sign In
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white border-t border-slate-200 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <div class="flex items-center justify-center gap-2 mb-4">
            <div class="w-8 h-8 bg-linear-to-br from-slate-800 to-slate-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">SK</span>
            </div>
            <span class="text-xl font-bold text-slate-900">StarterKit</span>
          </div>
          <p class="text-slate-600 mb-4">Built with ❤️ using Appwrite and Vue.js</p>
          <p class="text-sm text-slate-500">© 2026 StarterKit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>



<style scoped>
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>