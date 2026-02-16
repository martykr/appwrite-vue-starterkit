<script setup lang="ts">
import Header from '@/components/Header.vue'

import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { postsApi } from '@/api/posts';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

const title = ref('');
const content = ref('');
const isLoading = ref(false);
const error = ref('');

const handleSubmit = async () => {
  error.value = '';

  if (!authStore.user) {
    error.value = 'You must be logged in to create a post.';
    return;
  }

  if (!title.value.trim() || !content.value.trim()) {
    error.value = 'Please fill in all fields.';
    return;
  }

  isLoading.value = true;
  try {
    await postsApi.create(title.value, content.value, authStore.user.$id);
    router.push({ name: 'blog' });
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to create post.';
  } finally {
    isLoading.value = false;
  }
};

const handleCancel = () => {
  router.push({ name: 'blog' });
};
</script>

<template>
  <Header />

  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-slate-900 mb-2">Create New Post</h1>
        <p class="text-slate-600">Share your thoughts with the community</p>
      </div>

      <!-- Form Card -->
      <div class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 lg:p-8">
        <form @submit.prevent="handleSubmit" class="space-y-6">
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

          <!-- Title -->
          <div class="space-y-2">
            <label for="title" class="text-sm font-medium text-slate-700 flex items-center gap-2">
              <svg class="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              Title
            </label>
            <input
              id="title"
              v-model="title"
              type="text"
              placeholder="Enter an engaging title for your post..."
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                     placeholder:text-slate-400
                     focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                     disabled:bg-slate-50 disabled:text-slate-500
                     transition-all duration-200"
              :disabled="isLoading"
              required
            />
            <p class="text-xs text-slate-500">Choose a clear and descriptive title</p>
          </div>

          <!-- Content -->
          <div class="space-y-2">
            <label for="content" class="text-sm font-medium text-slate-700 flex items-center gap-2">
              <svg class="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Content
            </label>
            <textarea
              id="content"
              v-model="content"
              placeholder="Write your post content here... Share your ideas, stories, or insights."
              rows="12"
              class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm
                     placeholder:text-slate-400
                     focus:border-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10
                     disabled:bg-slate-50 disabled:text-slate-500
                     transition-all duration-200 resize-none"
              :disabled="isLoading"
              required
            ></textarea>
            <div class="flex items-center justify-between">
              <p class="text-xs text-slate-500">Markdown formatting is supported</p>
              <p class="text-xs text-slate-500">{{ content.length }} characters</p>
            </div>
          </div>

          <!-- Tips Box -->
          <div class="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">
                <p class="text-sm font-medium text-blue-900 mb-1">Writing tips</p>
                <ul class="text-xs text-blue-700 space-y-1">
                  <li>• Keep your title concise and engaging</li>
                  <li>• Break up long paragraphs for better readability</li>
                  <li>• Proofread before publishing</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              :disabled="isLoading"
              class="flex-1 sm:flex-none rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white
                     hover:bg-slate-800 active:scale-[0.98]
                     disabled:bg-slate-300 disabled:cursor-not-allowed
                     transition-all duration-200 shadow-lg shadow-slate-900/20"
            >
              <span v-if="!isLoading" class="flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Publish Post
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Publishing...
              </span>
            </button>

            <button
              type="button"
              @click="handleCancel"
              :disabled="isLoading"
              class="flex-1 sm:flex-none rounded-xl border-2 border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700
                     hover:border-slate-900 hover:bg-slate-50
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Preview Notice -->
      <div class="mt-6 text-center">
        <p class="text-sm text-slate-600">
          Need help?
          <a href="#" class="text-slate-900 font-medium hover:underline">View formatting guide</a>
        </p>
      </div>
    </div>
  </div>
</template>