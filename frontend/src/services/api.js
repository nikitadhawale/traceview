import axios from 'axios'

// Single axios instance, used by every service file below.
// withCredentials:true is required so the HTTP-only auth cookies set by
// the backend are sent with every request.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true,
})

// If a request fails with 401 (expired access token), try refreshing once
// and retry the original request — keeps the user logged in silently.
let isRefreshing = false
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry && !original.url.includes('/auth/')) {
      original._retry = true
      try {
        if (!isRefreshing) {
          isRefreshing = true
          await api.post('/api/auth/refresh')
          isRefreshing = false
        }
        return api(original)
      } catch {
        isRefreshing = false
      }
    }
    return Promise.reject(error)
  }
)

export default api
export const msg = (err, fallback) => err.response?.data?.message || fallback
