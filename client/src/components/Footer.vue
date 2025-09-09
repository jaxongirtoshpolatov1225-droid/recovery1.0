<template>
  <footer class="bg-white border-t border-gray-200">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Logo and Description -->
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-gradient-to-r from-body-500 via-soul-500 to-mind-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">R1</span>
            </div>
            <span class="text-xl font-bold text-gray-900">Recovery 1.0</span>
          </div>
          <p class="text-gray-600 text-sm max-w-md">
            Track your personal development across Body, Soul, and Mind dimensions. 
            Build better habits, achieve your goals, and unlock your full potential.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li>
              <router-link to="/" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Dashboard
              </router-link>
            </li>
            <li>
              <router-link to="/goals" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Goals
              </router-link>
            </li>
            <li>
              <router-link to="/analytics" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Analytics
              </router-link>
            </li>
            <li>
              <router-link to="/settings" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Settings
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Support</h3>
          <ul class="space-y-2">
            <li>
              <a href="#" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" class="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Section -->
      <div class="mt-8 pt-8 border-t border-gray-200">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <p class="text-sm text-gray-500">
            © 2024 Recovery 1.0. All rights reserved.
          </p>
          <div class="flex items-center space-x-4 mt-4 md:mt-0">
            <span class="text-sm text-gray-500">Made with ❤️ for personal growth</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// No additional logic needed for footer
</script>
