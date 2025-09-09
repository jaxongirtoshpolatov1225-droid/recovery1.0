import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLanguageStore = defineStore('language', () => {
  const currentLanguage = ref(localStorage.getItem('language') || 'en')
  
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'uz', name: 'O\'zbek', flag: '🇺🇿' }
  ]
  
  const setLanguage = (langCode) => {
    currentLanguage.value = langCode
    localStorage.setItem('language', langCode)
    // Update i18n locale if available
    if (window.i18n && window.i18n.global) {
      window.i18n.global.locale.value = langCode
    }
  }
  
  const getCurrentLanguage = computed(() => {
    const found = languages.find(lang => lang.code === currentLanguage.value)
    return found || languages[0] || { code: 'en', name: 'English', flag: '🇺🇸' }
  })
  
  return {
    currentLanguage,
    languages,
    setLanguage,
    getCurrentLanguage
  }
})
