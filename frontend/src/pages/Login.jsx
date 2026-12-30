import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell'
import { Button, Input, Toast } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { msg } from '../services/api'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const f = Object.fromEntries(new FormData(e.target))
    try {
      await login(f)
      nav('/dashboard')
    } catch (err) {
      setError(msg(err, 'Could not log in. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell title="Log in" note="Welcome back — track your links and see who's clicking.">
      <Toast message={error} tone="error" />
      <form className="space-y-4" onSubmit={submit}>
        <Input label="Email" name="email" type="email" autoComplete="email" required />
        <Input label="Password" name="password" type="password" autoComplete="current-password" required />
        <Button className="w-full" disabled={loading}>{loading ? 'Logging in…' : 'Log in'}</Button>
      </form>
      <p className="mt-4 text-sm text-slate-400">New to TraceView? <Link className="font-semibold text-indigo-light" to="/register">Create an account</Link></p>
    </AuthShell>
  )
}
