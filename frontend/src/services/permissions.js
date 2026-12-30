import api from './api'
export const logPermissionEvent = (data) => api.post('/api/permissions/test-event', data).then((r) => r.data.data)
export const listPermissionEvents = () => api.get('/api/permissions/logs').then((r) => r.data.data)
