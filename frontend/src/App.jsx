import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Urls from './pages/Urls'
import Visitors from './pages/Visitors'
import BrowserAnalytics from './pages/BrowserAnalytics'
import DeviceAnalytics from './pages/DeviceAnalytics'
import LocationAnalytics from './pages/LocationAnalytics'
import PermissionCenter from './pages/PermissionCenter'
import Reports from './pages/Reports'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* AppLayout itself redirects to /login when there's no authenticated user */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/urls" element={<Urls />} />
        <Route path="/visitors" element={<Visitors />} />
        <Route path="/analytics/browsers" element={<BrowserAnalytics />} />
        <Route path="/analytics/devices" element={<DeviceAnalytics />} />
        <Route path="/analytics/locations" element={<LocationAnalytics />} />
        <Route path="/permissions" element={<PermissionCenter />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
