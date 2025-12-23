import api from './api'

const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
  
  // Local storage helpers
  setToken: (token) => {
    localStorage.setItem('token', token)
  },
  
  getToken: () => {
    return localStorage.getItem('token')
  },
  
  removeToken: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
  
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user))
  },
  
  getUser: () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },
  
  isAuthenticated: () => {
    return !!localStorage.getItem('token')
  }
}

export default authService