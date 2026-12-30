import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell'
import { Button, Input, Toast } from '../components/ui'
import { register } from '../services/auth'
import { msg } from '../services/api'

export default function Register() {
  const nav = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const f = Object.fromEntries(new FormData(e.target))
    try {
      await register(f)
      nav('/login', { state: { justRegistered: true } })
    } catch (err) {
      setError(msg(err, 'Could not create your account.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell title="Create your account" note="Start tracking your links in a couple of minutes.">
      <Toast message={error} tone="error" />
      <form className="space-y-4" onSubmit={submit}>
        <Input label="Full name" name="fullName" required />
        <Input label="Email" name="email" type="email" required />
        <Input label="Password (8+ characters)" name="password" type="password" minLength={8} required />
        <Input label="Confirm password" name="confirmPassword" type="password" required />
        <Button className="w-full" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</Button>
      </form>
      <p className="mt-4 text-sm text-slate-400">Already have an account? <Link className="font-semibold text-indigo-light" to="/login">Log in</Link></p>
    </AuthShell>
  )
}
