<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ $t('calendar.title') }}</h1>
          <p class="mt-2 text-gray-600">{{ $t('calendar.subtitle') }}</p>
        </div>
        <div class="flex items-center space-x-4">
          <button 
            @click="previousMonth"
            class="p-2 text-gray-400 hover:text-gray-600"
          >
            ←
          </button>
          <h2 class="text-xl font-semibold text-gray-900">{{ currentMonthYear }}</h2>
          <button 
            @click="nextMonth"
            class="p-2 text-gray-400 hover:text-gray-600"
          >
            →
          </button>
        </div>
      </div>

      <!-- Calendar Grid -->
      <div class="card">
        <!-- Days of week header -->
        <div class="grid grid-cols-7 gap-1 mb-2">
          <div 
            v-for="day in daysOfWeek" 
            :key="day"
            class="p-2 text-center text-sm font-medium text-gray-500"
          >
            {{ day }}
          </div>
        </div>

        <!-- Calendar days -->
        <div class="grid grid-cols-7 gap-1">
          <div 
            v-for="day in calendarDays" 
            :key="day.date"
            class="relative p-2 h-24 border border-gray-200 hover:bg-gray-50 cursor-pointer"
            :class="{
              'bg-gray-100': !day.isCurrentMonth,
              'bg-blue-50': day.isToday,
              'bg-green-50': day.completedTasks > 0
            }"
            @click="selectDay(day)"
          >
            <div class="flex items-center justify-between">
              <span 
                class="text-sm font-medium"
                :class="{
                  'text-gray-400': !day.isCurrentMonth,
                  'text-blue-600': day.isToday,
                  'text-gray-900': day.isCurrentMonth && !day.isToday
                }"
              >
                {{ day.day }}
              </span>
              <div v-if="day.completedTasks > 0" class="flex space-x-1">
                <div 
                  v-for="category in day.categories" 
                  :key="category"
                  class="w-2 h-2 rounded-full"
                  :class="getCategoryColor(category)"
                ></div>
              </div>
            </div>
            
            <!-- Task indicators -->
            <div v-if="day.completedTasks > 0" class="mt-1">
              <div class="text-xs text-gray-600">
                {{ day.completedTasks }}/{{ day.totalTasks }} tasks
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Selected Day Details -->
      <div v-if="selectedDay" class="mt-8">
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            {{ selectedDay.date }} - Daily Progress
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Body Tasks -->
            <div>
              <h4 class="font-medium text-body-900 mb-3 flex items-center">
                <span class="w-6 h-6 bg-body-500 rounded-full flex items-center justify-center mr-2">
                  <span class="text-white text-sm">💪</span>
                </span>
                Body Tasks
              </h4>
              <div class="space-y-2">
                <div 
                  v-for="task in selectedDay.bodyTasks" 
                  :key="task.id"
                  class="flex items-center space-x-2"
                >
                  <input 
                    type="checkbox" 
                    :checked="task.completed"
                    class="h-4 w-4 text-body-600 focus:ring-body-500 border-gray-300 rounded"
                  >
                  <span class="text-sm" :class="{ 'line-through text-gray-500': task.completed }">
                    {{ task.name }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Soul Tasks -->
            <div>
              <h4 class="font-medium text-soul-900 mb-3 flex items-center">
                <span class="w-6 h-6 bg-soul-500 rounded-full flex items-center justify-center mr-2">
                  <span class="text-white text-sm">🙏</span>
                </span>
                Soul Tasks
              </h4>
              <div class="space-y-2">
                <div 
                  v-for="task in selectedDay.soulTasks" 
                  :key="task.id"
                  class="flex items-center space-x-2"
                >
                  <input 
                    type="checkbox" 
                    :checked="task.completed"
                    class="h-4 w-4 text-soul-600 focus:ring-soul-500 border-gray-300 rounded"
                  >
                  <span class="text-sm" :class="{ 'line-through text-gray-500': task.completed }">
                    {{ task.name }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Mind Tasks -->
            <div>
              <h4 class="font-medium text-mind-900 mb-3 flex items-center">
                <span class="w-6 h-6 bg-mind-500 rounded-full flex items-center justify-center mr-2">
                  <span class="text-white text-sm">🧠</span>
                </span>
                Mind Tasks
              </h4>
              <div class="space-y-2">
                <div 
                  v-for="task in selectedDay.mindTasks" 
                  :key="task.id"
                  class="flex items-center space-x-2"
                >
                  <input 
                    type="checkbox" 
                    :checked="task.completed"
                    class="h-4 w-4 text-mind-600 focus:ring-mind-500 border-gray-300 rounded"
                  >
                  <span class="text-sm" :class="{ 'line-through text-gray-500': task.completed }">
                    {{ task.name }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const currentDate = ref(new Date())
const selectedDay = ref(null)

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const currentMonthYear = computed(() => {
  return currentDate.value.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  })
})

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDate = new Date(firstDay)
  startDate.setDate(startDate.getDate() - firstDay.getDay())
  
  const days = []
  const today = new Date()
  
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    
    const isCurrentMonth = date.getMonth() === month
    const isToday = date.toDateString() === today.toDateString()
    
    // Mock data for demonstration
    const completedTasks = isCurrentMonth ? Math.floor(Math.random() * 5) : 0
    const totalTasks = isCurrentMonth ? 5 : 0
    const categories = completedTasks > 0 ? ['body', 'soul', 'mind'].slice(0, Math.floor(Math.random() * 3) + 1) : []
    
    days.push({
      date: date.toISOString().split('T')[0],
      day: date.getDate(),
      isCurrentMonth,
      isToday,
      completedTasks,
      totalTasks,
      categories,
      bodyTasks: [
        { id: 1, name: 'Exercise 30min', completed: Math.random() > 0.5 },
        { id: 2, name: 'Drink water', completed: Math.random() > 0.5 }
      ],
      soulTasks: [
        { id: 1, name: 'Meditation', completed: Math.random() > 0.5 },
        { id: 2, name: 'Gratitude', completed: Math.random() > 0.5 }
      ],
      mindTasks: [
        { id: 1, name: 'Read 30min', completed: Math.random() > 0.5 },
        { id: 2, name: 'Learn new skill', completed: Math.random() > 0.5 }
      ]
    })
  }
  
  return days
})

const getCategoryColor = (category) => {
  const colors = {
    body: 'bg-body-500',
    soul: 'bg-soul-500',
    mind: 'bg-mind-500'
  }
  return colors[category] || 'bg-gray-500'
}

const selectDay = (day) => {
  selectedDay.value = day
}

const previousMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}

const nextMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}

onMounted(() => {
  // Load calendar data
})
</script>
