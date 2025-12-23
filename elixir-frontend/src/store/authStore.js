import { create } from 'zustand'
import authService from '../services/authService'

const useAuthStore = create((set, get) => ({
  user: authService.getUser(),
  token: authService.getToken(),
  isAuthenticated: authService.isAuthenticated(),
  isLoading: false,

  login: async (credentials) => {
    set({ isLoading: true })
    try {
      const response = await authService.login(credentials)
      const { token, user } = response.data
      
      authService.setToken(token)
      authService.setUser(user)
      
      set({
        user,
        token,
        isAuthenticated: true,
        isLoading: false
      })
      
      return response.data
    } catch (error) {
      set({ isLoading: false })
      throw error
    }
  },

  logout: () => {
    authService.removeToken()
    set({
      user: null,
      token: null,
      isAuthenticated: false
    })
  },

  updateUser: (userData) => {
    const updatedUser = { ...get().user, ...userData }
    authService.setUser(updatedUser)
    set({ user: updatedUser })
  },

  checkAuth: () => {
    const token = authService.getToken()
    const user = authService.getUser()
    
    if (token && user) {
      set({
        user,
        token,
        isAuthenticated: true
      })
    } else {
      set({
        user: null,
        token: null,
        isAuthenticated: false
      })
    }
  }
}))

export default useAuthStore