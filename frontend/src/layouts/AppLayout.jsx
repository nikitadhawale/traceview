import { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { useAuth } from '../context/AuthContext'
import { Loading } from '../components/ui'

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  const { user, checking } = useAuth()

  if (checking) return <Loading />
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-navy-950 lg:pl-64">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <Topbar onMenu={() => setOpen(true)} />
      <main className="mx-auto max-w-6xl p-4 sm:p-8"><Outlet /></main>
    </div>
  )
}
