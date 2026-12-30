import { useState } from 'react'
import { Menu, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth()
  const [menu, setMenu] = useState(false)
  const nav = useNavigate()

  return (
    <div className="flex items-center justify-between border-b border-navy-700 bg-navy-900 px-4 py-3">
      <button aria-label="Open menu" className="lg:invisible text-slate-300" onClick={onMenu}><Menu /></button>
      <div className="relative ml-auto">
        <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-200 hover:bg-navy-800">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo text-xs font-bold text-white">
            {user?.fullName?.[0]?.toUpperCase() || '?'}
          </span>
          {user?.fullName} <ChevronDown size={14} />
        </button>
        {menu && (
          <div className="absolute right-0 mt-1 w-40 rounded-lg border border-navy-700 bg-navy-900 py-1 shadow-xl">
            <button onClick={async () => { await logout(); nav('/login') }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-200 hover:bg-navy-800">
              <LogOut size={15} /> Log out
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
