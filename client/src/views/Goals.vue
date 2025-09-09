<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ $t('goals.title') }}</h1>
          <p class="mt-2 text-gray-600">{{ $t('goals.subtitle') }}</p>
        </div>
        <button 
          @click="showCreateModal = true"
          class="btn btn-primary flex items-center"
        >
          <span class="text-lg mr-2">+</span>
          {{ $t('goals.newGoal') }}
        </button>
      </div>

      <!-- Goals Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="goal in goals" 
          :key="goal.id"
          class="card hover:shadow-md transition-shadow"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center space-x-3">
              <div 
                class="w-12 h-12 rounded-full flex items-center justify-center"
                :class="getCategoryColor(goal.category)"
              >
                <span class="text-white text-xl">{{ getCategoryIcon(goal.category) }}</span>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">{{ goal.title }}</h3>
                <p class="text-sm text-gray-600">{{ goal.category }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <span 
                class="px-2 py-1 text-xs font-medium rounded-full"
                :class="getStatusColor(goal.status)"
              >
                {{ goal.status }}
              </span>
            </div>
          </div>

          <p class="text-sm text-gray-600 mb-4">{{ goal.description }}</p>

          <!-- Progress Bar -->
          <div class="mb-4">
            <div class="flex justify-between text-sm text-gray-600 mb-1">
              <span>{{ $t('goals.progress') }}</span>
              <span>{{ goal.progress }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                class="h-2 rounded-full transition-all duration-300"
                :class="getCategoryColor(goal.category, 'bg')"
                :style="{ width: `${goal.progress}%` }"
              ></div>
            </div>
          </div>

          <!-- Goal Details -->
          <div class="flex items-center justify-between text-sm text-gray-500">
            <span>{{ $t('goals.due') }}: {{ formatDate(goal.dueDate) }}</span>
            <span>{{ goal.completedTasks }}/{{ goal.totalTasks }} {{ $t('goals.tasks') }}</span>
          </div>

          <!-- Actions -->
          <div class="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-200">
            <button 
              @click="editGoal(goal)"
              class="flex-1 text-sm text-blue-600 hover:text-blue-500 font-medium"
            >
              {{ $t('goals.editGoal') }}
            </button>
            <button 
              @click="viewGoal(goal)"
              class="flex-1 text-sm text-gray-600 hover:text-gray-500 font-medium"
            >
              {{ $t('goals.viewDetails') }}
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="goals.length === 0" class="text-center py-12">
        <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-gray-400 text-4xl">🎯</span>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">{{ $t('goals.noGoals') }}</h3>
        <p class="text-gray-600 mb-6">{{ $t('goals.createFirstGoal') }}</p>
        <button 
          @click="showCreateModal = true"
          class="btn btn-primary"
        >
          {{ $t('goals.createYourFirstGoal') }}
        </button>
      </div>

      <!-- Create Goal Modal -->
      <div v-if="showCreateModal" class="fixed inset-0 z-50 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="showCreateModal = false"></div>
          
          <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <form @submit.prevent="createGoal">
              <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-lg font-medium text-gray-900">{{ $t('goals.createGoal') }}</h3>
                  <button 
                    @click="showCreateModal = false"
                    class="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <div class="space-y-4">
                  <div>
                    <label class="label">{{ $t('goals.goalTitle') }}</label>
                    <input
                      v-model="newGoal.title"
                      type="text"
                      class="input"
                      :placeholder="$t('goals.goalTitle')"
                      required
                    >
                  </div>
                  
                  <div>
                    <label class="label">{{ $t('goals.category') }}</label>
                    <select v-model="newGoal.category" class="input" required>
                      <option value="">{{ $t('goals.selectCategory') }}</option>
                      <option value="body">{{ $t('goals.bodyCategory') }}</option>
                      <option value="soul">{{ $t('goals.soulCategory') }}</option>
                      <option value="mind">{{ $t('goals.mindCategory') }}</option>
                    </select>
                  </div>
                  
                  <div>
                    <label class="label">{{ $t('goals.description') }}</label>
                    <textarea
                      v-model="newGoal.description"
                      rows="3"
                      class="input"
                      :placeholder="$t('goals.description')"
                    ></textarea>
                  </div>
                  
                  <div>
                    <label class="label">{{ $t('goals.dueDate') }}</label>
                    <input
                      v-model="newGoal.dueDate"
                      type="date"
                      class="input"
                      required
                    >
                  </div>
                </div>
              </div>
              
              <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="submit"
                  class="btn btn-primary w-full sm:w-auto sm:ml-3"
                >
                  {{ $t('goals.createGoal') }}
                </button>
                <button
                  type="button"
                  @click="showCreateModal = false"
                  class="btn btn-secondary w-full sm:w-auto mt-3 sm:mt-0"
                >
                  {{ $t('common.cancel') }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const showCreateModal = ref(false)

const newGoal = ref({
  title: '',
  category: '',
  description: '',
  dueDate: ''
})

const goals = ref([
  {
    id: 1,
    title: 'Exercise Daily',
    category: 'body',
    description: 'Complete 30 minutes of physical activity every day',
    status: 'active',
    progress: 75,
    dueDate: '2024-02-01',
    completedTasks: 15,
    totalTasks: 20
  },
  {
    id: 2,
    title: 'Meditation Practice',
    category: 'soul',
    description: 'Practice mindfulness meditation for 20 minutes daily',
    status: 'active',
    progress: 60,
    dueDate: '2024-01-15',
    completedTasks: 12,
    totalTasks: 20
  },
  {
    id: 3,
    title: 'Learn JavaScript',
    category: 'mind',
    description: 'Complete online JavaScript course and build 3 projects',
    status: 'completed',
    progress: 100,
    dueDate: '2024-01-01',
    completedTasks: 20,
    totalTasks: 20
  }
])

const getCategoryColor = (category, type = 'bg') => {
  const colors = {
    body: type === 'bg' ? 'bg-body-500' : 'bg-body-500',
    soul: type === 'bg' ? 'bg-soul-500' : 'bg-soul-500',
    mind: type === 'bg' ? 'bg-mind-500' : 'bg-mind-500'
  }
  return colors[category] || 'bg-gray-500'
}

const getCategoryIcon = (category) => {
  const icons = {
    body: '💪',
    soul: '🙏',
    mind: '🧠'
  }
  return icons[category] || '🎯'
}

const getStatusColor = (status) => {
  const colors = {
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    paused: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const getCategoryName = (category) => {
  const names = {
    body: 'Body',
    soul: 'Soul',
    mind: 'Mind'
  }
  return names[category] || category
}

const getStatusName = (status) => {
  const names = {
    active: 'Active',
    completed: 'Completed',
    paused: 'Paused',
    cancelled: 'Cancelled'
  }
  return names[status] || status
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const createGoal = () => {
  const goal = {
    id: Date.now(),
    ...newGoal.value,
    status: 'active',
    progress: 0,
    completedTasks: 0,
    totalTasks: 1
  }
  
  goals.value.unshift(goal)
  showCreateModal.value = false
  
  // Reset form
  newGoal.value = {
    title: '',
    category: '',
    description: '',
    dueDate: ''
  }
}

const editGoal = (goal) => {
  // Implement edit functionality
  console.log('Edit goal:', goal)
}

const viewGoal = (goal) => {
  // Implement view details functionality
  console.log('View goal:', goal)
}

onMounted(() => {
  // Load goals from API
})
</script>
