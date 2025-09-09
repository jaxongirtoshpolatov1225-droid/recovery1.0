<template>
  <div class="relative" ref="dropdown">
    <button
      @click="toggleDropdown"
      class="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
    >
      <span class="text-lg">{{ currentLanguage?.flag || '🇺🇸' }}</span>
      <span>{{ currentLanguage?.name || 'English' }}</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </button>

    <!-- Dropdown Menu -->
    <div 
      v-if="showDropdown"
      class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200"
    >
      <button
        v-for="language in languages"
        :key="language.code"
        @click="changeLanguage(language.code)"
        class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-3"
        :class="{ 'bg-blue-50 text-blue-700': currentLanguage?.code === language.code }"
      >
        <span class="text-lg">{{ language.flag }}</span>
        <span>{{ language.name }}</span>
        <svg 
          v-if="currentLanguage?.code === language.code"
          class="w-4 h-4 ml-auto text-blue-600"
          fill="currentColor" 
          viewBox="0 0 20 20"
        >
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '../stores/language'

const languageStore = useLanguageStore()
const { languages, setLanguage, getCurrentLanguage } = languageStore

const showDropdown = ref(false)
const dropdown = ref(null)

const currentLanguage = computed(() => {
  return getCurrentLanguage.value || { code: 'en', name: 'English', flag: '🇺🇸' }
})

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const changeLanguage = (langCode) => {
  setLanguage(langCode)
  showDropdown.value = false
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  if (dropdown.value && !dropdown.value.contains(event.target)) {
    showDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
