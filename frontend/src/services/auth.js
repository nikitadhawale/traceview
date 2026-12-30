import api from './api'
export const register = (data) => api.post('/api/auth/register', data).then((r) => r.data.data)
export const login = (data) => api.post('/api/auth/login', data).then((r) => r.data.data)
export const logout = () => api.post('/api/auth/logout').then((r) => r.data.data)
export const me = () => api.get('/api/auth/me').then((r) => r.data.data)
