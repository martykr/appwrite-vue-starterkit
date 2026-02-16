<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const auth = useAuthStore();

const loading = ref(false);
const success = ref('');
const error = ref('');

const resetMessages = () => {
  success.value = '';
  error.value = '';
};

const verifyFromUrl = async () => {
  const userId = route.query.userId as string;
  const secret = route.query.secret as string;

  if (!userId || !secret) return;

  loading.value = true;

  try {
    await auth.confirmEmail(userId, secret);
    success.value = 'Your email has been successfully verified.';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to confirm email.';
  } finally {
    loading.value = false;
  }
};

const resendVerification = async () => {
  if (!auth.user?.email) {
    error.value = 'No email address found.';
    return;
  }

  resetMessages();
  loading.value = true;

  try {
    await auth.sendVerificationEmail();
    success.value = 'Verification email sent. Check your inbox.';
  } catch (e: any) {
    error.value = e.success || 'Failed to resend verification email.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (auth.user?.emailVerification) {
    success.value = 'Your email is already verified.';
    return;
  }

  verifyFromUrl();
});
</script>


<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
          <svg class="w-8 h-8 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Email verification</h1>
        <p class="text-slate-600">Verify your email to continue</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
        <!-- Verified success message -->
        <div v-if="success" class="space-y-6">
          <div class="rounded-xl bg-emerald-50 border border-emerald-100 p-6 text-center">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-4">
              <svg class="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p class="text-sm font-medium text-emerald-900 mb-1">Email verified!</p>
            <p class="text-sm text-emerald-700">{{ success }}</p>
          </div>

          <router-link
            to="/login"
            class="block w-full rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white
                   hover:bg-slate-800 active:scale-[0.98]
                   transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            Continue to sign in
          </router-link>
        </div>

        <!-- Not verified -->
        <div v-else class="space-y-6">
          <!-- Info message -->
          <div class="rounded-xl bg-amber-50 border border-amber-100 p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">
                <p class="text-sm font-medium text-amber-900 mb-1">Verification required</p>
                <p class="text-sm text-amber-700">
                  Your email address is not verified yet. Please check your inbox for the verification link.
                </p>
              </div>
            </div>
          </div>

          <!-- Email display -->
          <div v-if="auth.user?.email" class="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <p class="text-xs font-medium text-slate-500 mb-1">Email sent to:</p>
            <p class="text-sm font-semibold text-slate-900">{{ auth.user.email }}</p>
          </div>

          <!-- Processing message -->
          <div
            v-if="loading"
            class="rounded-xl bg-blue-50 border border-blue-100 p-4 flex items-center gap-3"
          >
            <svg class="animate-spin h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p class="text-sm text-blue-800">Sending verification email...</p>
          </div>

          <!-- Error message -->
          <div
            v-if="error"
            class="rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3"
          >
            <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-sm text-red-800">{{ error }}</p>
          </div>

          <!-- Resend button -->
          <button
            @click="resendVerification"
            :disabled="loading"
            class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                   hover:bg-slate-800 active:scale-[0.98]
                   disabled:bg-slate-300 disabled:cursor-not-allowed
                   transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            <span v-if="!loading" class="flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Resend verification email
            </span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
          </button>

          <!-- Help text -->
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <p class="text-xs font-medium text-slate-700 mb-2">Didn't receive the email?</p>
            <ul class="space-y-1">
              <li class="text-xs text-slate-600 flex items-start gap-2">
                <span class="text-slate-400 mt-0.5">•</span>
                Check your spam or junk folder
              </li>
              <li class="text-xs text-slate-600 flex items-start gap-2">
                <span class="text-slate-400 mt-0.5">•</span>
                Make sure you entered the correct email
              </li>
              <li class="text-xs text-slate-600 flex items-start gap-2">
                <span class="text-slate-400 mt-0.5">•</span>
                Click the button above to resend
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-6 text-center">
        <p class="text-sm text-slate-600">
          Need help?
          <a href="#" class="text-slate-900 font-medium hover:underline">Contact support</a>
        </p>
      </div>
    </div>
  </div>
</template>
