<template>
  <nav class="bg-white shadow-sm border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-gradient-to-r from-body-500 via-soul-500 to-mind-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">R1</span>
            </div>
            <span class="text-xl font-bold text-gray-900">Recovery 1.0</span>
          </router-link>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            to="/" 
            class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-blue-600 bg-blue-50': $route.name === 'dashboard' }"
          >
            {{ $t('nav.dashboard') }}
          </router-link>
          <router-link 
            to="/goals" 
            class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-blue-600 bg-blue-50': $route.name === 'goals' }"
          >
            {{ $t('nav.goals') }}
          </router-link>
          <router-link 
            to="/calendar" 
            class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-blue-600 bg-blue-50': $route.name === 'calendar' }"
          >
            {{ $t('nav.calendar') }}
          </router-link>
          <router-link 
            to="/analytics" 
            class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{ 'text-blue-600 bg-blue-50': $route.name === 'analytics' }"
          >
            {{ $t('nav.analytics') }}
          </router-link>
        </div>

        <!-- User Menu -->
        <div class="flex items-center space-x-4">
          <!-- Language Switcher -->
          <LanguageSwitcher />
          
          <!-- Notifications -->
          <button class="p-2 text-gray-400 hover:text-gray-600 relative">
            <BellIcon class="h-5 w-5" />
            <span v-if="notificationCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {{ notificationCount }}
            </span>
          </button>

          <!-- Profile Dropdown -->
          <div class="relative" ref="profileDropdown">
            <button 
              @click="toggleProfileDropdown"
              class="flex items-center space-x-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <div class="w-8 h-8 bg-gradient-to-r from-body-500 via-soul-500 to-mind-500 rounded-full flex items-center justify-center">
                <span class="text-white font-medium text-sm">{{ userInitials }}</span>
              </div>
              <span class="hidden md:block text-gray-700">{{ authStore.user?.name || 'User' }}</span>
              <ChevronDownIcon class="h-4 w-4 text-gray-400" />
            </button>

            <!-- Dropdown Menu -->
            <div 
              v-if="showProfileDropdown"
              class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200"
            >
              <router-link 
                to="/profile" 
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="closeProfileDropdown"
              >
                {{ $t('nav.profile') }}
              </router-link>
              <router-link 
                to="/settings" 
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="closeProfileDropdown"
              >
                {{ $t('nav.settings') }}
              </router-link>
              <hr class="my-1">
              <button 
                @click="handleLogout"
                class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {{ $t('nav.logout') }}
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button 
            @click="toggleMobileMenu"
            class="p-2 text-gray-400 hover:text-gray-600"
          >
            <Bars3Icon v-if="!showMobileMenu" class="h-6 w-6" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <div v-if="showMobileMenu" class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
          <router-link 
            to="/" 
            class="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            @click="closeMobileMenu"
          >
            Dashboard
          </router-link>
          <router-link 
            to="/goals" 
            class="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            @click="closeMobileMenu"
          >
            Goals
          </router-link>
          <router-link 
            to="/calendar" 
            class="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            @click="closeMobileMenu"
          >
            Calendar
          </router-link>
          <router-link 
            to="/analytics" 
            class="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            @click="closeMobileMenu"
          >
            Analytics
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { BellIcon, ChevronDownIcon, Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import LanguageSwitcher from './LanguageSwitcher.vue'

const router = useRouter()
const authStore = useAuthStore()

const showProfileDropdown = ref(false)
const showMobileMenu = ref(false)
const notificationCount = ref(3) // Mock data

const userInitials = computed(() => {
  const name = authStore.user?.name || 'User'
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
})

const toggleProfileDropdown = () => {
  showProfileDropdown.value = !showProfileDropdown.value
}

const closeProfileDropdown = () => {
  showProfileDropdown.value = false
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
  closeProfileDropdown()
}

// Close dropdowns when clicking outside
const handleClickOutside = (event) => {
  if (showProfileDropdown.value && !event.target.closest('[ref="profileDropdown"]')) {
    showProfileDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
