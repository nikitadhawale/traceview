import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Link2, Users, Globe2, Smartphone, MapPin, ShieldCheck, FileBarChart, User, Settings,
} from 'lucide-react'

const nav = [
  ['/dashboard', 'Overview', LayoutDashboard],
  ['/urls', 'URL Management', Link2],
  ['/visitors', 'Visitor Logs', Users],
  ['/analytics/browsers', 'Browser Analytics', Globe2],
  ['/analytics/devices', 'Device Analytics', Smartphone],
  ['/analytics/locations', 'Location Analytics', MapPin],
  ['/permissions', 'Permission Center', ShieldCheck],
  ['/reports', 'Reports', FileBarChart],
  ['/profile', 'Profile', User],
  ['/settings', 'Settings', Settings],
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-20 bg-black/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col overflow-y-auto border-r border-navy-700 bg-navy-900 p-4 lg:visible lg:translate-x-0 ${open ? '' : 'invisible -translate-x-full'}`}>
        <p className="px-3 py-2 font-display text-2xl text-white">TraceView</p>
        <nav className="mt-4 space-y-1">
          {nav.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-indigo text-white' : 'text-slate-300 hover:bg-navy-800'}`}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
