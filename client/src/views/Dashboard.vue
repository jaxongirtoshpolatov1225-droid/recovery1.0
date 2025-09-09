<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ $t('dashboard.welcome', { name: authStore.user?.name || 'User' }) }}</h1>
          <p class="mt-2 text-gray-600">{{ $t('dashboard.subtitle') }}</p>
        </div>
          <div class="text-right">
            <p class="text-sm text-gray-500">{{ $t('dashboard.todaysDate') }}</p>
            <p class="text-lg font-semibold text-gray-900">{{ currentDate }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <!-- Body Stats -->
        <div class="card bg-gradient-to-br from-body-50 to-body-100 border-body-200">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-semibold text-body-900">{{ $t('dashboard.body') }}</h3>
              <p class="text-3xl font-bold text-body-600">{{ bodyStats.completed }}/{{ bodyStats.total }}</p>
              <p class="text-sm text-body-600">{{ $t('dashboard.physicalActivities') }}</p>
            </div>
            <div class="w-16 h-16 bg-body-500 rounded-full flex items-center justify-center">
              <span class="text-white text-2xl">💪</span>
            </div>
          </div>
          <div class="mt-4">
            <div class="w-full bg-body-200 rounded-full h-2">
              <div 
                class="bg-body-500 h-2 rounded-full transition-all duration-300"
                :style="{ width: `${(bodyStats.completed / bodyStats.total) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Soul Stats -->
        <div class="card bg-gradient-to-br from-soul-50 to-soul-100 border-soul-200">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-semibold text-soul-900">{{ $t('dashboard.soul') }}</h3>
              <p class="text-3xl font-bold text-soul-600">{{ soulStats.completed }}/{{ soulStats.total }}</p>
              <p class="text-sm text-soul-600">{{ $t('dashboard.spiritualPractices') }}</p>
            </div>
            <div class="w-16 h-16 bg-soul-500 rounded-full flex items-center justify-center">
              <span class="text-white text-2xl">🙏</span>
            </div>
          </div>
          <div class="mt-4">
            <div class="w-full bg-soul-200 rounded-full h-2">
              <div 
                class="bg-soul-500 h-2 rounded-full transition-all duration-300"
                :style="{ width: `${(soulStats.completed / soulStats.total) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Mind Stats -->
        <div class="card bg-gradient-to-br from-mind-50 to-mind-100 border-mind-200">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-semibold text-mind-900">{{ $t('dashboard.mind') }}</h3>
              <p class="text-3xl font-bold text-mind-600">{{ mindStats.completed }}/{{ mindStats.total }}</p>
              <p class="text-sm text-mind-600">{{ $t('dashboard.mentalActivities') }}</p>
            </div>
            <div class="w-16 h-16 bg-mind-500 rounded-full flex items-center justify-center">
              <span class="text-white text-2xl">🧠</span>
            </div>
          </div>
          <div class="mt-4">
            <div class="w-full bg-mind-200 rounded-full h-2">
              <div 
                class="bg-mind-500 h-2 rounded-full transition-all duration-300"
                :style="{ width: `${(mindStats.completed / mindStats.total) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Today's Tasks -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <!-- Body Tasks -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-semibold text-gray-900 flex items-center">
              <span class="w-8 h-8 bg-body-500 rounded-full flex items-center justify-center mr-3">
                <span class="text-white text-sm">💪</span>
              </span>
              {{ $t('dashboard.bodyTasks') }}
            </h2>
            <span class="text-sm text-gray-500">{{ bodyTasks.filter(t => t.completed).length }}/{{ bodyTasks.length }}</span>
          </div>
          <div class="space-y-3">
            <div 
              v-for="task in bodyTasks" 
              :key="task.id"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <input 
                type="checkbox" 
                :checked="task.completed"
                @change="toggleTask('body', task.id)"
                class="h-4 w-4 text-body-600 focus:ring-body-500 border-gray-300 rounded"
              >
              <span class="flex-1 text-sm" :class="{ 'line-through text-gray-500': task.completed }">
                {{ task.name }}
              </span>
              <span v-if="task.streak > 0" class="streak-badge streak-bronze">
                {{ task.streak }} day streak
              </span>
            </div>
          </div>
        </div>

        <!-- Soul Tasks -->
        <div class="card">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-semibold text-gray-900 flex items-center">
              <span class="w-8 h-8 bg-soul-500 rounded-full flex items-center justify-center mr-3">
                <span class="text-white text-sm">🙏</span>
              </span>
              {{ $t('dashboard.soulTasks') }}
            </h2>
            <span class="text-sm text-gray-500">{{ soulTasks.filter(t => t.completed).length }}/{{ soulTasks.length }}</span>
          </div>
          <div class="space-y-3">
            <div 
              v-for="task in soulTasks" 
              :key="task.id"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <input 
                type="checkbox" 
                :checked="task.completed"
                @change="toggleTask('soul', task.id)"
                class="h-4 w-4 text-soul-600 focus:ring-soul-500 border-gray-300 rounded"
              >
              <span class="flex-1 text-sm" :class="{ 'line-through text-gray-500': task.completed }">
                {{ task.name }}
              </span>
              <span v-if="task.streak > 0" class="streak-badge streak-silver">
                {{ task.streak }} day streak
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Mind Tasks -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-semibold text-gray-900 flex items-center">
            <span class="w-8 h-8 bg-mind-500 rounded-full flex items-center justify-center mr-3">
              <span class="text-white text-sm">🧠</span>
            </span>
            {{ $t('dashboard.mindTasks') }}
          </h2>
          <span class="text-sm text-gray-500">{{ mindTasks.filter(t => t.completed).length }}/{{ mindTasks.length }}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div 
            v-for="task in mindTasks" 
            :key="task.id"
            class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <input 
              type="checkbox" 
              :checked="task.completed"
              @change="toggleTask('mind', task.id)"
              class="h-4 w-4 text-mind-600 focus:ring-mind-500 border-gray-300 rounded"
            >
            <span class="flex-1 text-sm" :class="{ 'line-through text-gray-500': task.completed }">
              {{ task.name }}
            </span>
            <span v-if="task.streak > 0" class="streak-badge streak-gold">
              {{ task.streak }} day streak
            </span>
          </div>
        </div>
      </div>

      <!-- Achievements -->
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <span class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-sm">🏆</span>
          </span>
          {{ $t('dashboard.recentAchievements') }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            v-for="achievement in achievements" 
            :key="achievement.id"
            class="flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
          >
            <div class="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <span class="text-white text-xl">{{ achievement.icon }}</span>
            </div>
            <div>
              <h3 class="font-semibold text-gray-900">{{ achievement.title }}</h3>
              <p class="text-sm text-gray-600">{{ achievement.description }}</p>
              <p class="text-xs text-gray-500">{{ achievement.date }}</p>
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

// Current date
const currentDate = computed(() => {
  return new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
})

// Mock data - in real app, this would come from API
const bodyTasks = ref([
  { id: 1, name: '30 minutes of exercise', completed: true, streak: 5 },
  { id: 2, name: 'Drink 8 glasses of water', completed: false, streak: 0 },
  { id: 3, name: 'Get 8 hours of sleep', completed: true, streak: 3 },
  { id: 4, name: 'Take vitamins', completed: false, streak: 0 }
])

const soulTasks = ref([
  { id: 1, name: 'Morning prayer/meditation', completed: true, streak: 7 },
  { id: 2, name: 'Gratitude journaling', completed: true, streak: 4 },
  { id: 3, name: 'Read spiritual text', completed: false, streak: 0 },
  { id: 4, name: 'Acts of kindness', completed: true, streak: 2 }
])

const mindTasks = ref([
  { id: 1, name: 'Read for 30 minutes', completed: true, streak: 6 },
  { id: 2, name: 'Learn something new', completed: false, streak: 0 },
  { id: 3, name: 'Practice a skill', completed: true, streak: 3 },
  { id: 4, name: 'Write in journal', completed: true, streak: 8 }
])

const achievements = ref([
  {
    id: 1,
    title: '7-Day Streak!',
    description: 'Completed all Body tasks for 7 days',
    icon: '🥉',
    date: '2 days ago'
  },
  {
    id: 2,
    title: 'Mind Master',
    description: 'Read for 30+ minutes daily for a week',
    icon: '🧠',
    date: '1 week ago'
  },
  {
    id: 3,
    title: 'Soul Seeker',
    description: 'Maintained daily meditation practice',
    icon: '🙏',
    date: '3 days ago'
  }
])

// Computed stats
const bodyStats = computed(() => ({
  completed: bodyTasks.value.filter(t => t.completed).length,
  total: bodyTasks.value.length
}))

const soulStats = computed(() => ({
  completed: soulTasks.value.filter(t => t.completed).length,
  total: soulTasks.value.length
}))

const mindStats = computed(() => ({
  completed: mindTasks.value.filter(t => t.completed).length,
  total: mindTasks.value.length
}))

// Methods
const toggleTask = (category, taskId) => {
  let tasks
  switch (category) {
    case 'body':
      tasks = bodyTasks.value
      break
    case 'soul':
      tasks = soulTasks.value
      break
    case 'mind':
      tasks = mindTasks.value
      break
  }
  
  const task = tasks.find(t => t.id === taskId)
  if (task) {
    task.completed = !task.completed
    if (task.completed) {
      task.streak++
    } else {
      task.streak = 0
    }
  }
}

onMounted(() => {
  // Load user data and tasks
  console.log('Dashboard mounted')
})
</script>
