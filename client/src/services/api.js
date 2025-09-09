import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, logout user
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  logout: () => api.post('/auth/logout'),
}

// Tasks API
export const tasksApi = {
  getTasks: (date) => api.get('/tasks', { params: { date } }),
  updateTask: (taskId, data) => api.put(`/tasks/${taskId}`, data),
  createTask: (data) => api.post('/tasks', data),
  deleteTask: (taskId) => api.delete(`/tasks/${taskId}`),
  getStreaks: () => api.get('/tasks/streaks'),
}

// Goals API
export const goalsApi = {
  getGoals: () => api.get('/goals'),
  createGoal: (data) => api.post('/goals', data),
  updateGoal: (goalId, data) => api.put(`/goals/${goalId}`, data),
  deleteGoal: (goalId) => api.delete(`/goals/${goalId}`),
  getProgress: (goalId) => api.get(`/goals/${goalId}/progress`),
}

// Analytics API
export const analyticsApi = {
  getStats: (period) => api.get('/analytics/stats', { params: { period } }),
  getCharts: (period) => api.get('/analytics/charts', { params: { period } }),
  getInsights: () => api.get('/analytics/insights'),
  exportData: (format) => api.get('/analytics/export', { params: { format } }),
}

// Achievements API
export const achievementsApi = {
  getAchievements: () => api.get('/achievements'),
  getUnlocked: () => api.get('/achievements/unlocked'),
  claimAchievement: (achievementId) => api.post(`/achievements/${achievementId}/claim`),
}

// Settings API
export const settingsApi = {
  getSettings: () => api.get('/settings'),
  updateSettings: (data) => api.put('/settings', data),
  getNotifications: () => api.get('/settings/notifications'),
  updateNotifications: (data) => api.put('/settings/notifications', data),
}

// Google Sheets API
export const sheetsApi = {
  exportToSheets: (data) => api.post('/sheets/export', data),
  getSheetsUrl: () => api.get('/sheets/url'),
}

export default api
