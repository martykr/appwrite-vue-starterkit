<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const userId = route.query.userId as string | undefined;
const secret = route.query.secret as string | undefined;

const password = ref('');
const passwordAgain = ref('');
const loading = ref(false);
const error = ref('');

const hasValidParams = !!userId && !!secret;

const resetError = () => {
  error.value = '';
};

const submit = async () => {
  if (!hasValidParams) return;

  resetError();

  if (password.value !== passwordAgain.value) {
    error.value = 'Passwords do not match.';
    return;
  }

  loading.value = true;

  try {
    await auth.confirmPasswordReset(
      userId!,
      secret!,
      password.value,
    );

    router.push({ name: 'login' });
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to reset password.';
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
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Set new password</h1>
        <p class="text-slate-600">Create a strong password for your account</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
        <!-- Invalid link message -->
        <div
          v-if="!hasValidParams"
          class="space-y-6"
        >
          <div class="rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3">
            <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div class="flex-1">
              <p class="text-sm font-medium text-red-800 mb-1">Invalid or expired link</p>
              <p class="text-sm text-red-700">This password reset link is no longer valid. Please request a new one.</p>
            </div>
          </div>

          <router-link
            to="/reset-password"
            class="block w-full rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white
                   hover:bg-slate-800 active:scale-[0.98]
                   transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            Request new reset link
          </router-link>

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

        <!-- Form -->
        <form v-else @submit.prevent="submit" class="space-y-6">
          <!-- Error Message -->
          <div
            v-if="error"
            class="rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3"
          >
            <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-sm text-red-800">{{ error }}</p>
          </div>

          <!-- New password -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700">New password</label>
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

          <!-- Confirm password -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700">Confirm new password</label>
            <input
              v-model="passwordAgain"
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

          <!-- Password requirements -->
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <p class="text-xs font-medium text-slate-700 mb-2">Password requirements:</p>
            <ul class="space-y-1">
              <li class="text-xs text-slate-600 flex items-center gap-2">
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                At least 8 characters long
              </li>
              <li class="text-xs text-slate-600 flex items-center gap-2">
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Contains both letters and numbers
              </li>
            </ul>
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
            <span v-if="!loading">Reset password</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </span>
          </button>
        </form>
      </div>

      <!-- Help text -->
      <div class="mt-6 text-center">
        <p class="text-sm text-slate-600">
          Remember your password?
          <router-link to="/login" class="text-slate-900 font-medium hover:underline">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

