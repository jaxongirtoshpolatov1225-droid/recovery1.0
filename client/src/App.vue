<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <NavBar v-if="!isAuthPage" />
    
    <!-- Main Content -->
    <main class="min-h-screen">
      <router-view />
    </main>
    
    <!-- Footer -->
    <Footer v-if="!isAuthPage" />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'

const route = useRoute()
const authStore = useAuthStore()

const isAuthPage = computed(() => {
  return route.name === 'login' || route.name === 'register'
})

onMounted(async () => {
  // Load user on app start if token exists
  if (authStore.token && !authStore.user) {
    await authStore.loadUser()
  }
})
</script>

<style>
/* Global styles */
#app {
  font-family: 'Inter', system-ui, sans-serif;
}
</style>
