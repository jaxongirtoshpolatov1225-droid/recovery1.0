<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">{{ $t('profile.title') }}</h1>
        <p class="mt-2 text-gray-600">{{ $t('profile.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profile Info -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Basic Info -->
          <div class="card">
            <h2 class="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
            <form @submit.prevent="updateProfile" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="label">Full Name</label>
                  <input
                    v-model="profile.name"
                    type="text"
                    class="input"
                    placeholder="Enter your full name"
                  >
                </div>
                <div>
                  <label class="label">Email</label>
                  <input
                    v-model="profile.email"
                    type="email"
                    class="input"
                    placeholder="Enter your email"
                  >
                </div>
              </div>
              <div>
                <label class="label">Bio</label>
                <textarea
                  v-model="profile.bio"
                  rows="3"
                  class="input"
                  placeholder="Tell us about yourself"
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary" :disabled="loading">
                {{ loading ? 'Updating...' : 'Update Profile' }}
              </button>
            </form>
          </div>

          <!-- Recovery Stats -->
          <div class="card">
            <h2 class="text-xl font-semibold text-gray-900 mb-6">Recovery Statistics</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="text-center">
                <div class="text-3xl font-bold text-body-600">{{ stats.totalDays }}</div>
                <div class="text-sm text-gray-600">Total Days</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-soul-600">{{ stats.currentStreak }}</div>
                <div class="text-sm text-gray-600">Current Streak</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-mind-600">{{ stats.achievements }}</div>
                <div class="text-sm text-gray-600">Achievements</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Avatar -->
          <div class="card text-center">
            <div class="w-24 h-24 bg-gradient-to-r from-body-500 via-soul-500 to-mind-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span class="text-white text-3xl font-bold">{{ userInitials }}</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">{{ authStore.user?.name || 'User' }}</h3>
            <p class="text-sm text-gray-600">{{ authStore.user?.email || 'user@example.com' }}</p>
            <button class="mt-4 text-sm text-blue-600 hover:text-blue-500">
              Change Avatar
            </button>
          </div>

          <!-- Achievements -->
          <div class="card">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
            <div class="space-y-3">
              <div 
                v-for="achievement in recentAchievements" 
                :key="achievement.id"
                class="flex items-center space-x-3"
              >
                <div class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span class="text-white text-sm">{{ achievement.icon }}</span>
                </div>
                <div>
                  <div class="text-sm font-medium text-gray-900">{{ achievement.title }}</div>
                  <div class="text-xs text-gray-500">{{ achievement.date }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="card">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div class="space-y-2">
              <button class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                Export Data
              </button>
              <button class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                Download Report
              </button>
              <button class="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                Share Progress
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const profile = ref({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  bio: authStore.user?.bio || ''
})

const loading = ref(false)

const stats = ref({
  totalDays: 45,
  currentStreak: 12,
  achievements: 8
})

const recentAchievements = ref([
  { id: 1, title: '7-Day Streak', icon: '🥉', date: '2 days ago' },
  { id: 2, title: 'Mind Master', icon: '🧠', date: '1 week ago' },
  { id: 3, title: 'Soul Seeker', icon: '🙏', date: '3 days ago' }
])

const userInitials = computed(() => {
  const name = authStore.user?.name || 'User'
  return name.split(' ').map(n => n[0]).join('').toUpperCase()
})

const updateProfile = async () => {
  loading.value = true
  try {
    await authStore.updateProfile(profile.value)
    // Show success message
  } catch (error) {
    console.error('Profile update failed:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Load user profile data
})
</script>
