<script setup lang="ts">
import Header from '@/components/Header.vue'

import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';

const auth = useAuthStore();

const loading = ref(false);
const error = ref('');
const success = ref('');

const name = ref('');
const email = ref('');
const passwordForEmail = ref('');

const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');

onMounted(() => {
  if (!auth.user) return;
  name.value = auth.user.name;
  email.value = auth.user.email;
});

const resetMessages = () => {
  error.value = '';
  success.value = '';
};

const updateName = async () => {
  resetMessages();
  loading.value = true;

  try {
    await auth.update(name.value);
    success.value = 'Name updated';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to update name';
  } finally {
    loading.value = false;
  }
};

const updateEmail = async () => {
  resetMessages();

  if (!email.value.includes('@')) {
    error.value = 'Invalid email';
    return;
  }

  if (!passwordForEmail.value) {
    error.value = 'Password required';
    return;
  }

  loading.value = true;

  try {
    await auth.updateEmail(email.value, passwordForEmail.value);
    await auth.sendVerificationEmail();
    success.value = 'Verification email sent';
    passwordForEmail.value = '';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to update email';
  } finally {
    loading.value = false;
  }
};

const updatePassword = async () => {
  resetMessages();

  if (newPassword.value !== confirmPassword.value) {
    error.value = 'Passwords do not match';
    return;
  }

  if (newPassword.value.length < 8) {
    error.value = 'Password too short';
    return;
  }

  loading.value = true;

  try {
    await auth.updatePassword(currentPassword.value, newPassword.value);
    success.value = 'Password updated';
    currentPassword.value = newPassword.value = confirmPassword.value = '';
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to update password';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <Header />
  
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Account settings</h1>
        <p class="text-slate-600">Manage your account information and preferences</p>
      </div>

      <!-- Messages -->
      <div class="mb-6 space-y-4">
        <!-- Success Message -->
        <div
          v-if="success"
          class="rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-3"
        >
          <svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm text-emerald-800">{{ success }}</p>
        </div>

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
      </div>

      <!-- Settings Sections -->
      <div class="space-y-6">
        
        <!-- Change Name Card -->
        <section class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 lg:p-8">
          <div class="flex items-center gap-3 mb-6">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100">
              <svg class="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-slate-900">Display name</h2>
              <p class="text-sm text-slate-600">Update your display name</p>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">Name</label>
              <input
                v-model="name"
                type="text"
                placeholder="Your name"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <button
              @click="updateName"
              :disabled="loading"
              class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                     hover:bg-slate-800 active:scale-[0.98]
                     disabled:bg-slate-300 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-slate-900/20"
            >
              <span v-if="!loading">Save name</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </span>
            </button>
          </div>
        </section>

        <!-- Change Email Card -->
        <section class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 lg:p-8">
          <div class="flex items-center gap-3 mb-6">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100">
              <svg class="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-slate-900">Email address</h2>
              <p class="text-sm text-slate-600">Update your email address</p>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">New email</label>
              <input
                v-model="email"
                type="email"
                placeholder="you@example.com"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">Current password</label>
              <input
                v-model="passwordForEmail"
                type="password"
                placeholder="••••••••"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <button
              @click="updateEmail"
              :disabled="loading"
              class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                     hover:bg-slate-800 active:scale-[0.98]
                     disabled:bg-slate-300 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-slate-900/20"
            >
              <span v-if="!loading">Change email</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </span>
            </button>
          </div>
        </section>

        <!-- Change Password Card -->
        <section class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 lg:p-8">
          <div class="flex items-center gap-3 mb-6">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100">
              <svg class="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h2 class="text-lg font-semibold text-slate-900">Password</h2>
              <p class="text-sm text-slate-600">Change your password to keep your account secure</p>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">Current password</label>
              <input
                v-model="currentPassword"
                type="password"
                placeholder="••••••••"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">New password</label>
              <input
                v-model="newPassword"
                type="password"
                placeholder="••••••••"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <div class="space-y-2">
              <label class="text-sm font-medium text-slate-700">Confirm new password</label>
              <input
                v-model="confirmPassword"
                type="password"
                placeholder="••••••••"
                class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                       placeholder:text-slate-400
                       focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                       disabled:bg-slate-50 disabled:text-slate-500
                       transition-all duration-200"
                :disabled="loading"
              />
            </div>

            <button
              @click="updatePassword"
              :disabled="loading"
              class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white
                     hover:bg-slate-800 active:scale-[0.98]
                     disabled:bg-slate-300 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-slate-900/20"
            >
              <span v-if="!loading">Change password</span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </span>
            </button>
          </div>

          <!-- Password requirements -->
          <div class="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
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
        </section>

      </div>
    </div>
  </div>
</template>

