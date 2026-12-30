import api from './api'
export const listUrls = (params) => api.get('/api/urls', { params }).then((r) => r.data.data)
export const createUrl = (data) => api.post('/api/urls', data).then((r) => r.data.data)
export const updateUrl = (id, data) => api.put(`/api/urls/${id}`, data).then((r) => r.data.data)
export const toggleUrlStatus = (id) => api.patch(`/api/urls/${id}/status`).then((r) => r.data.data)
export const deleteUrl = (id) => api.delete(`/api/urls/${id}`).then((r) => r.data.data)
export const searchWebsites = (q) => api.get('/api/search/websites', { params: { q } }).then((r) => r.data.data)
