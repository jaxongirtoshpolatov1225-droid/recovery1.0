import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const loading = ref(false)

  // Getters
  const isAuthenticated = computed(() => {
    console.log('Auth check:', { token: !!token.value, user: !!user.value, isAuth: !!(token.value && user.value) })
    return !!(token.value && user.value)
  })

  // Actions
  const login = async (email, password) => {
    loading.value = true
    try {
      const response = await authApi.login(email, password)
      console.log('Login response:', response.data) // Debug log
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', response.data.token)
      return response.data
    } catch (error) {
      console.error('Login error:', error) // Debug log
      throw new Error(error.response?.data?.message || 'Login failed')
    } finally {
      loading.value = false
    }
  }

  const register = async (name, email, password) => {
    loading.value = true
    try {
      const response = await authApi.register(name, email, password)
      console.log('Register response:', response.data) // Debug log
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', response.data.token)
      return response.data
    } catch (error) {
      console.error('Register error:', error) // Debug log
      throw new Error(error.response?.data?.message || 'Registration failed')
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  const loadUser = async () => {
    if (!token.value) return

    loading.value = true
    try {
      const response = await authApi.getProfile()
      user.value = response.data.user
    } catch (error) {
      // Token might be invalid, logout user
      logout()
    } finally {
      loading.value = false
    }
  }

  const updateProfile = async (profileData) => {
    loading.value = true
    try {
      const response = await authApi.updateProfile(profileData)
      user.value = { ...user.value, ...response.data.user }
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Profile update failed')
    } finally {
      loading.value = false
    }
  }

  return {
    // State
    user,
    token,
    loading,
    // Getters
    isAuthenticated,
    // Actions
    login,
    register,
    logout,
    loadUser,
    updateProfile
  }
})
