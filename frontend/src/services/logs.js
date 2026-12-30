import api from './api'
export const listLogs = (params) => api.get('/api/logs', { params }).then((r) => r.data.data)
export const exportLogsUrl = (params) => {
  const qs = new URLSearchParams(params).toString()
  return `${api.defaults.baseURL}/api/logs/export${qs ? '?' + qs : ''}`
}
