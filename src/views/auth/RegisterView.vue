<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

const name = ref('');
const email = ref('');
const password = ref('');

const loading = ref(false);
const success = ref('');
const error = ref('');

const resetMessages = () => {
  success.value = '';
  error.value = '';
};

const register = async () => {
  resetMessages();
  loading.value = true;

  try {
    await auth.register(email.value, password.value, name.value);
    success.value = 'Account created successfully. Go to login page to logging in.';
    password.value = '';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Registration failed.';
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
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Create account</h1>
        <p class="text-slate-600">Start your journey with us today</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
        <!-- Success Message -->
        <div
          v-if="success"
          class="mb-6 rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-3"
        >
          <svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-emerald-800">{{ success }}</p>
        </div>

        <!-- Error Message -->
        <div
          v-if="error"
          class="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3"
        >
          <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-red-800">{{ error }}</p>
        </div>

        <form @submit.prevent="register" class="space-y-5">
          <!-- Name -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700">Full Name</label>
            <input
              v-model="name"
              type="text"
              required
              :disabled="loading"
              placeholder="John Doe"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                     placeholder:text-slate-400
                     focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                     disabled:bg-slate-50 disabled:text-slate-500
                     transition-all duration-200"
            />
          </div>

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
            <label class="text-sm font-medium text-slate-700">Password</label>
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
            <p class="text-xs text-slate-500 mt-1">Must be at least 8 characters long</p>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                   hover:bg-slate-800 active:scale-[0.98]
                   disabled:bg-slate-300 disabled:cursor-not-allowed
                   transition-all duration-200 shadow-lg shadow-slate-900/20 mt-6"
          >
            <span v-if="!loading">Create account</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating account...
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-slate-200"></div>
          </div>
          <div class="relative flex justify-center text-xs">
            <span class="bg-white px-3 text-slate-500">Already have an account?</span>
          </div>
        </div>

        <!-- Login link -->
        <router-link
          to="/login"
          class="block w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700
                 hover:border-slate-900 hover:bg-slate-50
                 transition-all duration-200"
        >
          Sign in instead
        </router-link>
      </div>

      <!-- Terms -->
      <p class="mt-6 text-center text-xs text-slate-500">
        By creating an account, you agree to our
        <a href="#" class="text-slate-700 hover:text-slate-900 underline">Terms of Service</a>
        and
        <a href="#" class="text-slate-700 hover:text-slate-900 underline">Privacy Policy</a>
      </p>
    </div>
  </div>
</template>
