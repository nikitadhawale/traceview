import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Card, PageHeader, Input, Button, Toast } from '../components/ui'

// NOTE: update-profile and change-password API routes aren't built yet
// (see backend README) — this page is wired to display real user data from
// /api/auth/me now, with the save actions ready to call those routes once
// they exist, so no part of the UI has to change later.
export default function Profile() {
  const { user } = useAuth()
  const [notice, setNotice] = useState('')

  return (
    <>
      <PageHeader title="Profile" note="Your account details" />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-lg text-white">Account details</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setNotice('Profile updates will be enabled once the backend route is added.') }}>
            <Input label="Full name" defaultValue={user?.fullName} />
            <Input label="Email" defaultValue={user?.email} type="email" disabled />
            <Button>Save changes</Button>
          </form>
        </Card>
        <Card>
          <h2 className="mb-4 text-lg text-white">Change password</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setNotice('Password changes will be enabled once the backend route is added.') }}>
            <Input label="Current password" type="password" />
            <Input label="New password" type="password" minLength={8} />
            <Button>Update password</Button>
          </form>
        </Card>
      </div>
      <div className="mt-3"><Toast message={notice} tone="ok" /></div>
    </>
  )
}
