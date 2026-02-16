<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const goBack = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push({ name: 'home' });
  }
};
</script>

<template>
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4">
    <div class="max-w-2xl w-full text-center">
      <!-- Animated 404 -->
      <div class="mb-8 relative">
        <div class="text-[180px] sm:text-[240px] font-bold text-slate-200 leading-none select-none">
          404
        </div>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-32 h-32 bg-white rounded-full shadow-xl shadow-slate-200/50 flex items-center justify-center animate-bounce">
            <svg class="w-16 h-16 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Content Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 lg:p-12 mb-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Page not found
        </h1>
        <p class="text-lg text-slate-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        <!-- Search suggestions -->
        <div class="bg-slate-50 rounded-xl border border-slate-200 p-6 mb-8">
          <p class="text-sm font-medium text-slate-700 mb-3">Here are some helpful links instead:</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <router-link
              :to="{ name: 'home' }"
              class="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-white p-3 rounded-lg transition-all"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </router-link>

            <router-link
              :to="{ name: 'blog' }"
              class="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-white p-3 rounded-lg transition-all"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Blog
            </router-link>

            <router-link
              v-if="authStore.isLoggedIn"
              :to="{ name: 'home' }"
              class="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-white p-3 rounded-lg transition-all"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Home
            </router-link>

            <router-link
              v-if="authStore.isLoggedIn"
              :to="{ name: 'account' }"
              class="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 hover:bg-white p-3 rounded-lg transition-all"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Account
            </router-link>
          </div>
        </div>

        <!-- Primary action -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            @click="goBack"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Back
          </button>

          <router-link
            :to="{ name: 'home' }"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:border-slate-900 hover:bg-slate-50 transition-all duration-200"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Home
          </router-link>
        </div>
      </div>

      <!-- Fun fact -->
      <div class="text-center">
        <p class="text-sm text-slate-500">
          💡 Fun fact: The first documented use of "404" was in 1993
        </p>
      </div>
    </div>
  </div>
</template>