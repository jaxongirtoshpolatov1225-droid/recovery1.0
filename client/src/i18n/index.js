import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import uz from './locales/uz.json'

const messages = {
  en,
  uz
}

const i18n = createI18n({
  legacy: false, // Composition API mode
  locale: localStorage.getItem('language') || 'en',
  fallbackLocale: 'en',
  messages,
  globalInjection: true
})

// Make i18n globally available
window.i18n = i18n

export default i18n
