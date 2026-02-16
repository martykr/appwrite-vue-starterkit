<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

const email = ref('');
const loading = ref(false);
const success = ref('');
const error = ref('');

const resetMessages = () => {
  success.value = '';
  error.value = '';
};

const submit = async () => {
  resetMessages();
  loading.value = true;

  try {
    await auth.requestPasswordReset(email.value);
    success.value = 'If that email exists, check your inbox for reset instructions.';
    email.value = '';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Something went wrong.';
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
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
          <svg class="w-8 h-8 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Forgot password?</h1>
        <p class="text-slate-600">No worries, we'll send you reset instructions</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
        <!-- Success Message -->
        <div
          v-if="success"
          class="mb-6 rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-3"
        >
          <svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <div class="flex-1">
            <p class="text-sm font-medium text-emerald-800 mb-1">Email sent!</p>
            <p class="text-sm text-emerald-700">{{ success }}</p>
          </div>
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

        <form @submit.prevent="submit" class="space-y-6">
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
            <p class="text-xs text-slate-500 mt-1">Enter the email associated with your account</p>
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
            <span v-if="!loading">Send reset instructions</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
          </button>
        </form>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-slate-200"></div>
          </div>
          <div class="relative flex justify-center text-xs">
            <span class="bg-white px-3 text-slate-500">Remember your password?</span>
          </div>
        </div>

        <!-- Back to login -->
        <router-link
          to="/login"
          class="flex items-center justify-center gap-2 w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700
                 hover:border-slate-900 hover:bg-slate-50
                 transition-all duration-200"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to sign in
        </router-link>
      </div>

      <!-- Help text -->
      <div class="mt-6 text-center">
        <p class="text-sm text-slate-600">
          Need help?
          <a href="#" class="text-slate-900 font-medium hover:underline">Contact support</a>
        </p>
      </div>
    </div>
  </div>
</template>

