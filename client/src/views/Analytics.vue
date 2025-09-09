<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">{{ $t('analytics.title') }}</h1>
        <p class="mt-2 text-gray-600">{{ $t('analytics.subtitle') }}</p>
      </div>

      <!-- Period Selector -->
      <div class="mb-8">
        <div class="flex space-x-2">
          <button 
            v-for="period in periods"
            :key="period.value"
            @click="selectedPeriod = period.value"
            class="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
            :class="selectedPeriod === period.value 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'"
          >
            {{ period.label }}
          </button>
        </div>
      </div>

      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="card">
          <div class="flex items-center">
            <div class="w-12 h-12 bg-body-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xl">💪</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">{{ $t('analytics.bodyCompletion') }}</p>
              <p class="text-2xl font-bold text-body-600">85%</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="w-12 h-12 bg-soul-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xl">🙏</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">{{ $t('analytics.soulCompletion') }}</p>
              <p class="text-2xl font-bold text-soul-600">72%</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="w-12 h-12 bg-mind-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xl">🧠</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Mind Completion</p>
              <p class="text-2xl font-bold text-mind-600">91%</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center">
            <div class="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <span class="text-white text-xl">🔥</span>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Current Streak</p>
              <p class="text-2xl font-bold text-yellow-600">12 days</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <!-- Progress Chart -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Progress Over Time</h3>
          <div class="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p class="text-gray-500">Chart will be implemented with Chart.js</p>
          </div>
        </div>

        <!-- Category Distribution -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
          <div class="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p class="text-gray-500">Pie chart will be implemented here</p>
          </div>
        </div>
      </div>

      <!-- Detailed Analytics -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Body Analytics -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-6 h-6 bg-body-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm">💪</span>
            </span>
            Body Analytics
          </h3>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Exercise</span>
                <span>90%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-body-500 h-2 rounded-full" style="width: 90%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Nutrition</span>
                <span>75%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-body-500 h-2 rounded-full" style="width: 75%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Sleep</span>
                <span>85%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-body-500 h-2 rounded-full" style="width: 85%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Soul Analytics -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-6 h-6 bg-soul-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm">🙏</span>
            </span>
            Soul Analytics
          </h3>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Meditation</span>
                <span>80%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-soul-500 h-2 rounded-full" style="width: 80%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Gratitude</span>
                <span>65%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-soul-500 h-2 rounded-full" style="width: 65%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Prayer</span>
                <span>70%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-soul-500 h-2 rounded-full" style="width: 70%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Mind Analytics -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span class="w-6 h-6 bg-mind-500 rounded-full flex items-center justify-center mr-2">
              <span class="text-white text-sm">🧠</span>
            </span>
            Mind Analytics
          </h3>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Reading</span>
                <span>95%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-mind-500 h-2 rounded-full" style="width: 95%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Learning</span>
                <span>88%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-mind-500 h-2 rounded-full" style="width: 88%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Journaling</span>
                <span>92%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div class="bg-mind-500 h-2 rounded-full" style="width: 92%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedPeriod = ref('week')

const periods = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
  { label: 'Year', value: 'year' }
]
</script>
