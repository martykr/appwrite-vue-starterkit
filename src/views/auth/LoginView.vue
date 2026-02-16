<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');

const resetError = () => {
  error.value = '';
};

const login = async () => {
  resetError();
  loading.value = true;

  try {
    await auth.login(email.value, password.value);
    router.push({ name: '' });
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Login failed.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Welcome back</h1>
        <p class="text-slate-600">Sign in to your account to continue</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
        <form @submit.prevent="login" class="space-y-6">
          <!-- Email -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700">Email</label>
            <input
              v-model="email"
              type="email"
              required
              :disabled="loading"
              placeholder="you@example.com"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                     placeholder:text-slate-400
                     focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                     disabled:bg-slate-50 disabled:text-slate-500
                     transition-all duration-200"
            />
          </div>

          <!-- Password -->
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="text-sm font-medium text-slate-700">Password</label>
              <router-link 
                to="/reset-password" 
                class="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Forgot?
              </router-link>
            </div>
            <input
              v-model="password"
              type="password"
              required
              :disabled="loading"
              placeholder="••••••••"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                     placeholder:text-slate-400
                     focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                     disabled:bg-slate-50 disabled:text-slate-500
                     transition-all duration-200"
            />
          </div>

          <!-- Error -->
          <div
            v-if="error"
            class="rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3"
          >
            <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-sm text-red-800">{{ error }}</p>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                   hover:bg-slate-800 active:scale-[0.98]
                   disabled:bg-slate-300 disabled:cursor-not-allowed
                   transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            <span v-if="!loading">Sign in</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Signing in...
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-slate-200"></div>
          </div>
          <div class="relative flex justify-center text-xs">
            <span class="bg-white px-3 text-slate-500">New to our platform?</span>
          </div>
        </div>

        <!-- Register link -->
        <router-link
          to="/register"
          class="block w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700
                 hover:border-slate-900 hover:bg-slate-50
                 transition-all duration-200"
        >
          Create an account
        </router-link>
      </div>
    </div>
  </div>
</template>

