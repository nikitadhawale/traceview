import api from './api'
export const getOverview = () => api.get('/api/analytics/overview').then((r) => r.data.data)
export const getClicksOverTime = (params) => api.get('/api/analytics/clicks', { params }).then((r) => r.data.data)
export const getBrowsers = (params) => api.get('/api/analytics/browsers', { params }).then((r) => r.data.data)
export const getDevices = (params) => api.get('/api/analytics/devices', { params }).then((r) => r.data.data)
export const getLocations = (params) => api.get('/api/analytics/locations', { params }).then((r) => r.data.data)
export const getTopUrls = () => api.get('/api/analytics/top-urls').then((r) => r.data.data)
