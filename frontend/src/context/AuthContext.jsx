import { createContext, useContext, useEffect, useState } from 'react'
import * as auth from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true) // true while we ask "am I already logged in?" on page load

  useEffect(() => {
    auth.me().then((d) => setUser(d.user)).catch(() => setUser(null)).finally(() => setChecking(false))
  }, [])

  const login = async (data) => { const d = await auth.login(data); setUser(d.user); return d }
  const register = (data) => auth.register(data) // does NOT set user — spec requires login after registering
  const logout = async () => { await auth.logout(); setUser(null) }

  return (
    <AuthContext.Provider value={{ user, checking, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
