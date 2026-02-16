<script setup lang="ts">
import Header from '@/components/Header.vue'

import { ref, onMounted } from 'vue';
import { postsApi } from '@/api/posts';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const posts = ref<any[]>([]);
const isLoading = ref(true);
const error = ref('');

const fetchPosts = async () => {
  isLoading.value = true;
  try {
    posts.value = (await postsApi.list()).documents;
  } catch (e: any) {
    console.error(e.message);
    error.value = 'Failed to load posts.';
  } finally {
    isLoading.value = false;
  }
};

const deletePost = async (id: string) => {
  if (!confirm('Are you sure you want to delete this post?')) return;

  try {
    await postsApi.delete(id);
    posts.value = posts.value.filter(p => p.$id !== id);
  } catch (e: any) {
    console.error(e.message);
    alert('Failed to delete post.');
  }
};

onMounted(fetchPosts);
</script>

<template>
  <Header />

  <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-bold text-slate-900 mb-2">Blog Posts</h1>
          <p class="text-slate-600">Explore articles and stories from our community</p>
        </div>
        <router-link
          v-if="authStore.isLoggedIn"
          :to="{ name: 'blog-create' }"
          class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-slate-900/20"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </router-link>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-12">
        <div class="flex flex-col items-center justify-center gap-4">
          <svg class="animate-spin h-8 w-8 text-slate-600" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p class="text-slate-600 font-medium">Loading posts...</p>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="posts.length === 0" class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-12">
        <div class="text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
            <svg class="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-slate-900 mb-2">No posts yet</h3>
          <p class="text-slate-600 mb-6">Be the first to share your story with the community!</p>
          <router-link
            v-if="authStore.isLoggedIn"
            :to="{ name: 'blog-create' }"
            class="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 transition-all duration-200 shadow-lg shadow-slate-900/20"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Create First Post
          </router-link>
        </div>
      </div>

      <!-- Posts List -->
      <div v-else class="space-y-4">
        <div
          v-for="post in posts"
          :key="post.$id"
          class="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 hover:shadow-xl transition-all duration-200 group"
        >
          <div class="flex items-start justify-between gap-4 mb-4">
            <div class="flex-1 min-w-0">
              <router-link
                :to="{ name: 'blog-post', params: { id: post.$id } }"
                class="text-xl font-bold text-slate-900 hover:text-slate-700 transition-colors line-clamp-2 group-hover:underline"
              >
                {{ post.title }}
              </router-link>
              <div class="flex items-center gap-2 mt-2">
                <div class="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100">
                  <svg class="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p class="text-sm text-slate-600">
                  by <span class="font-medium text-slate-900">{{ post.user_name || 'Unknown' }}</span>
                </p>
              </div>
            </div>

            <!-- Action Buttons (for post owner) -->
            <div v-if="authStore.user?.$id === post.user_id" class="flex gap-2">
              <router-link
                :to="{ name: 'blog-edit', params: { id: post.$id } }"
                class="flex items-center justify-center w-9 h-9 rounded-lg border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:bg-slate-50 transition-all duration-200"
                title="Edit post"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </router-link>
              <button
                @click="deletePost(post.$id)"
                class="flex items-center justify-center w-9 h-9 rounded-lg border-2 border-red-200 text-red-600 hover:border-red-600 hover:bg-red-50 transition-all duration-200"
                title="Delete post"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Preview/Excerpt (optional - if you have excerpt field) -->
          <p v-if="post.excerpt" class="text-sm text-slate-600 line-clamp-2 mb-4">
            {{ post.excerpt }}
          </p>

          <!-- Read More Link -->
          <router-link
            :to="{ name: 'blog-post', params: { id: post.$id } }"
            class="inline-flex items-center gap-1 text-sm font-medium text-slate-900 hover:gap-2 transition-all duration-200"
          >
            Read article
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>