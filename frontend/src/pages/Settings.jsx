import { useState } from 'react'
import { Card, PageHeader, Button, Toast } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Settings() {
  const { logout } = useAuth()
  const nav = useNavigate()
  const [notice, setNotice] = useState('')

  const notImplemented = () => setNotice('This setting is not wired to the backend yet.')

  return (
    <>
      <PageHeader title="Settings" note="Account, notifications, privacy and sessions" />
      <div className="my-3"><Toast message={notice} tone="ok" /></div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg text-white">Notifications</h2>
          <label className="flex items-center justify-between py-2 text-sm text-slate-300">
            Email me a weekly summary
            <input type="checkbox" onChange={notImplemented} className="h-4 w-4" />
          </label>
          <label className="flex items-center justify-between py-2 text-sm text-slate-300">
            Email me when a link goes over 1,000 clicks
            <input type="checkbox" onChange={notImplemented} className="h-4 w-4" />
          </label>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg text-white">Privacy</h2>
          <p className="text-sm text-slate-400">Visitor location is approximate and derived from IP address at click time; raw IP addresses are never stored. Unique-visitor counts are cookie-based estimates.</p>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg text-white">Session</h2>
          <p className="mb-3 text-sm text-slate-400">You're logged in on this device.</p>
          <Button variant="danger" onClick={async () => { await logout(); nav('/login') }}>Log out</Button>
        </Card>
      </div>
    </>
  )
}
