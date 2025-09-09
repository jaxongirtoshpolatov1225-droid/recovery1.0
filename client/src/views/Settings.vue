<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">{{ $t('settings.title') }}</h1>
        <p class="mt-2 text-gray-600">{{ $t('settings.subtitle') }}</p>
      </div>

      <div class="space-y-8">
        <!-- General Settings -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">{{ $t('settings.general') }}</h2>
          <div class="space-y-6">
            <div>
              <label class="label">{{ $t('settings.theme') }}</label>
              <select v-model="settings.theme" class="input">
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            
            <div>
              <label class="label">{{ $t('settings.language') }}</label>
              <select v-model="settings.language" @change="changeLanguage" class="input">
                <option value="en">🇺🇸 English</option>
                <option value="uz">🇺🇿 O'zbek</option>
              </select>
            </div>
            
            <div>
              <label class="label">{{ $t('settings.timezone') }}</label>
              <select v-model="settings.timezone" class="input">
                <option value="UTC+5">UTC+5 (Tashkent)</option>
                <option value="UTC+0">UTC+0 (London)</option>
                <option value="UTC-5">UTC-5 (New York)</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Notification Settings -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">{{ $t('settings.notifications') }}</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Daily Reminders</h3>
                <p class="text-sm text-gray-600">Get reminded to complete your daily tasks</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.notifications.dailyReminders"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Streak Alerts</h3>
                <p class="text-sm text-gray-600">Get notified about your streak milestones</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.notifications.streakAlerts"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Achievement Notifications</h3>
                <p class="text-sm text-gray-600">Get notified when you unlock achievements</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.notifications.achievements"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Weekly Reports</h3>
                <p class="text-sm text-gray-600">Receive weekly progress summaries</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.notifications.weeklyReports"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
          </div>
        </div>

        <!-- Privacy Settings -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">Privacy & Data</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Data Sharing</h3>
                <p class="text-sm text-gray-600">Allow sharing progress with community (anonymously)</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.privacy.dataSharing"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Analytics</h3>
                <p class="text-sm text-gray-600">Help improve the app by sharing usage analytics</p>
              </div>
              <input 
                type="checkbox" 
                v-model="settings.privacy.analytics"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              >
            </div>
          </div>
        </div>

        <!-- Export & Backup -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">Export & Backup</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Export Data</h3>
                <p class="text-sm text-gray-600">Download your data in JSON or CSV format</p>
              </div>
              <button class="btn btn-secondary text-sm">
                Export
              </button>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Google Sheets Sync</h3>
                <p class="text-sm text-gray-600">Sync your data with Google Sheets</p>
              </div>
              <button class="btn btn-primary text-sm">
                Connect
              </button>
            </div>
          </div>
        </div>

        <!-- Account Actions -->
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">Account</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Change Password</h3>
                <p class="text-sm text-gray-600">Update your account password</p>
              </div>
              <button class="btn btn-secondary text-sm">
                Change
              </button>
            </div>
            
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-sm font-medium text-gray-900">Delete Account</h3>
                <p class="text-sm text-gray-600">Permanently delete your account and data</p>
              </div>
              <button class="btn btn-danger text-sm">
                Delete
              </button>
            </div>
          </div>
        </div>

        <!-- Save Button -->
        <div class="flex justify-end">
          <button 
            @click="saveSettings"
            :disabled="loading"
            class="btn btn-primary"
          >
            {{ loading ? 'Saving...' : 'Save Settings' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useLanguageStore } from '../stores/language'

const loading = ref(false)
const languageStore = useLanguageStore()

const settings = ref({
  theme: 'light',
  language: languageStore.currentLanguage.value,
  timezone: 'UTC+5',
  notifications: {
    dailyReminders: true,
    streakAlerts: true,
    achievements: true,
    weeklyReports: false
  },
  privacy: {
    dataSharing: false,
    analytics: true
  }
})

const changeLanguage = (event) => {
  const newLanguage = event.target.value
  languageStore.setLanguage(newLanguage)
  settings.value.language = newLanguage
}

const saveSettings = async () => {
  loading.value = true
  try {
    // Save settings to API
    console.log('Saving settings:', settings.value)
    // await settingsApi.updateSettings(settings.value)
  } catch (error) {
    console.error('Failed to save settings:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Load settings from API
  // settings.value = await settingsApi.getSettings()
})
</script>
