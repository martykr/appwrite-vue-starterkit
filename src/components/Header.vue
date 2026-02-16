<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

interface ExtendedHTMLElement extends HTMLElement {
  clickOutsideEvent?: (event: MouseEvent) => void;
}

const authStore = useAuthStore();
const router = useRouter();

const handleLogout = async () => {
  await authStore.logout();
  router.push({ name: 'login' });
};

const isMobileMenuOpen = ref(false);
const isUserMenuOpen = ref(false);

// Directive for detecting clicks outside of an element (used for user menu)
const vClickOutside = {
  mounted(el: ExtendedHTMLElement, binding: { value: () => void }) {
    el.clickOutsideEvent = (event: MouseEvent) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value();
      }
    };
    document.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted(el: ExtendedHTMLElement) {
    document.removeEventListener('click', el.clickOutsideEvent!);
  },
};
</script>  

<template>
  <header class="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo / Brand -->
        <router-link 
          :to="{ name: 'home' }" 
          class="flex items-center gap-2 font-bold text-xl text-slate-900 hover:text-slate-700 transition-colors"
        >
          <div class="w-8 h-8 bg-linear-to-br from-slate-800 to-slate-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">SK</span>
          </div>
          <span class="hidden sm:inline">StarterKit</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-1">
          <router-link 
            :to="{ name: 'blog' }" 
            class="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
          >
            Blog
          </router-link>
          
          <template v-if="authStore.isLoggedIn">
            <!-- User Menu -->
            <div class="relative ml-2">
              <button
              @click.stop="isUserMenuOpen = !isUserMenuOpen"
              class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-all"
              >
              <div class="w-8 h-8 bg-linear-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span class="hidden lg:inline max-w-25 truncate">{{ authStore.user?.name }}</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
              </button>

              <!-- Dropdown -->
              <div
              v-if="isUserMenuOpen"
              v-click-outside="() => isUserMenuOpen = false"
              class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50"
              >
              <div class="px-4 py-2 border-b border-slate-100">
                <p class="text-sm font-medium text-slate-900 truncate">{{ authStore.user?.name }}</p>
                <p class="text-xs text-slate-600 truncate">{{ authStore.user?.email }}</p>
              </div>
              
              <router-link 
                :to="{ name: 'account' }" 
                @click="isUserMenuOpen = false"
                class="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Account
              </router-link>
              
              <button
                @click="handleLogout"
                class="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
              </div>
            </div>
          </template>

          <template v-else>
            <router-link 
              :to="{ name: 'login' }" 
              class="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
            >
              Login
            </router-link>
            <router-link 
              :to="{ name: 'register' }" 
              class="px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-all shadow-lg shadow-slate-900/20"
            >
              Register
            </router-link>
          </template>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden border-t border-slate-200 py-4 space-y-1"
      >
        <router-link 
          :to="{ name: 'blog' }" 
          @click="isMobileMenuOpen = false"
          class="block px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
        >
          Blog
        </router-link>
        
        <template v-if="authStore.isLoggedIn">
          <!-- User info -->
          <div class="mt-2 px-4 pt-2 border-t border-slate-200 text-left">
            <p class="text-xs text-slate-500">Signed in as</p>
            <p class="text-sm font-medium text-slate-900 truncate">
              {{ authStore.user?.name }}
            </p>
            <p class="text-xs text-slate-600 truncate mb-2">
              {{ authStore.user?.email }}
            </p>
          </div>

          <!-- Account -->
          <router-link
            :to="{ name: 'account' }"
            @click="isMobileMenuOpen = false"
            class="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Account
          </router-link>

          <!-- Logout -->
          <button
            @click="handleLogout"
            class="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full text-left"
          >
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </template>

        <template v-else>
          <router-link 
            :to="{ name: 'login' }" 
            @click="isMobileMenuOpen = false"
            class="block px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all"
          >
            Login
          </router-link>
          <router-link 
            :to="{ name: 'register' }" 
            @click="isMobileMenuOpen = false"
            class="block px-4 py-2 text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-all shadow-lg shadow-slate-900/20"
          >
            Register
          </router-link>
        </template>
      </div>
    </nav>
  </header>
  </template>