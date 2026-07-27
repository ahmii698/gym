import React, { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  CalendarClock,
  Wallet,
  BarChart3,
  Settings,
  Crown,
} from 'lucide-react'
import './Sidebar.css'

const icons = {
  dashboard: LayoutDashboard,
  members: Users,
  trainers: Dumbbell,
  classes: CalendarClock,
  payments: Wallet,
  reports: BarChart3,
  settings: Settings,
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'members', label: 'Members' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'classes', label: 'Classes & Schedule' },
  { id: 'payments', label: 'Payments' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
]

export default function Sidebar() {
  const [active, setActive] = useState('dashboard')

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Crown size={20} />
        </div>
        <div>
          <h1 className="sidebar-brand-title">IRON VAULT</h1>
          <span className="sidebar-brand-sub">VIP Fitness Club</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = icons[item.id]
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
              onClick={() => setActive(item.id)}
            >
              <Icon size={18} strokeWidth={2} />
              <span>{item.label}</span>
              {isActive && <span className="sidebar-link-indicator" />}
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-upgrade">
          <p className="sidebar-upgrade-title">VIP Access Active</p>
          <p className="sidebar-upgrade-sub">All modules unlocked</p>
        </div>
      </div>
    </aside>
  )
}
