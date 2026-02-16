<script setup lang="ts">
import Header from '@/components/Header.vue'

import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { postsApi } from '@/api/posts';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const post = ref<any>(null);
const isLoading = ref(true);
const error = ref('');

const postId = route.params.id as string;

onMounted(async () => {
  try {
    const data = await postsApi.get(postId);
    post.value = data;
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Post not found.';
    setTimeout(() => router.push({ name: 'blog' }), 2000);
  } finally {
    isLoading.value = false;
  }
});

const deletePost = async () => {
  if (!confirm('Are you sure you want to delete this post?')) return;

  try {
    await postsApi.delete(postId);
    router.push({ name: 'blog' });
  } catch (e: any) {
    console.error(e.message);
    error.value =  'Failed to delete post.';
  }
};

// Dodaj tę funkcję do formatowania daty (jeśli jeszcze nie masz)
const formatDate = (dateString: string | number | Date) => {
  if (!dateString) return 'Recently';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};
</script>


<template>
  <Header />
  
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Back Button -->
      <button 
        @click="router.back()" 
        class="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium mb-8 group transition-colors"
      >
        <svg class="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to posts
      </button>

      <!-- Loading State -->
      <div v-if="isLoading" class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-12">
        <div class="flex flex-col items-center justify-center gap-4">
          <svg class="animate-spin h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p class="text-slate-600 font-medium">Loading post...</p>
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-8">
        <div class="rounded-xl bg-red-50 border border-red-100 p-6 flex items-start gap-3">
          <svg class="w-6 h-6 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div class="flex-1">
            <p class="text-sm font-medium text-red-900 mb-1">Error loading post</p>
            <p class="text-sm text-red-700">{{ error }}</p>
          </div>
        </div>
      </div>

      <!-- Post Content -->
      <article v-else-if="post" class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 overflow-hidden">
        <!-- Post Header -->
        <div class="p-8 lg:p-12 border-b border-slate-100">
          <h1 class="text-4xl font-bold text-slate-900 mb-6 leading-tight">
            {{ post.title }}
          </h1>
          
          <!-- Author Info -->
          <div class="flex items-center gap-4">
            <div class="flex items-center justify-center w-12 h-12 rounded-full bg-linear-to-br from-slate-100 to-slate-200">
              <svg class="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-900">
                {{ post.user_name || 'Unknown Author' }}
              </p>
              <p class="text-sm text-slate-600">
                {{ formatDate(post.$createdAt) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Post Body -->
        <div class="p-8 lg:p-12">
          <div class="prose prose-slate max-w-none">
            <div class="text-slate-800 whitespace-pre-wrap leading-relaxed text-base">
              {{ post.content }}
            </div>
          </div>
        </div>

        <!-- Author Actions -->
        <div v-if="authStore.user?.$id === post.user_id" class="p-8 lg:p-12 bg-slate-50 border-t border-slate-100">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-sm text-slate-600">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              You are the author of this post
            </div>
            <div class="flex gap-3">
              <router-link
                :to="{ name: 'blog-edit', params: { id: post.$id } }"
                class="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:border-slate-900 hover:bg-slate-50 transition-all duration-200"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Post
              </router-link>
              <button
                @click="deletePost"
                class="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-red-600/20"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete Post
              </button>
            </div>
          </div>
        </div>
      </article>

      <!-- Related Actions (for non-authors) -->
      <div v-if="post && authStore.user?.$id !== post.user_id && authStore.isLoggedIn" class="mt-6 text-center">
        <p class="text-sm text-slate-600">
          Want to share your own story?
          <router-link :to="{ name: 'blog-create' }" class="text-slate-900 font-medium hover:underline">
            Create a post
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>