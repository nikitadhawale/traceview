import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Card, PageHeader, Input, Button, Toast } from '../components/ui'
import api from '../services/api'

export default function Profile() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [tone, setTone] = useState('ok')

  const saveProfile = async (e) => {
    e.preventDefault()
    try {
      await api.put('/api/auth/profile', { fullName })
      setTone('ok')
      setNotice('Profile updated successfully.')
    } catch (err) {
      setTone('err')
      setNotice(err.response?.data?.message || 'Could not update profile.')
    }
  }

  const updatePassword = async (e) => {
    e.preventDefault()
    try {
      await api.put('/api/auth/password', { currentPassword, newPassword })
      setTone('ok')
      setNotice('Password updated successfully.')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      setTone('err')
      setNotice(err.response?.data?.message || 'Could not update password.')
    }
  }

  return (
    <>
      <PageHeader title="Profile" note="Your account details" />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg text-white">Account details</h2>
          <form className="space-y-4" onSubmit={saveProfile}>
            <Input label="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <Input label="Email" defaultValue={user?.email} type="email" disabled />
            <Button>Save changes</Button>
          </form>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg text-white">Change password</h2>
          <form className="space-y-4" onSubmit={updatePassword}>
            <Input label="Current password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
            <Input label="New password" type="password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            <Button>Update password</Button>
          </form>
        </Card>
      </div>
      <div className="mt-3"><Toast message={notice} tone={tone} /></div>
    </>
  )
}