import React from 'react'
import { Search, Bell, ChevronDown } from 'lucide-react'
import './Topbar.css'

export default function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h2 className="topbar-title">Dashboard Overview</h2>
        <p className="topbar-date">Monday, 27 July 2026</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={16} className="topbar-search-icon" />
          <input type="text" placeholder="Search members, trainers..." />
        </div>

        <button className="topbar-icon-btn">
          <Bell size={18} />
          <span className="topbar-badge">3</span>
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">RA</div>
          <div className="topbar-profile-info">
            <span className="topbar-profile-name">Rana Ahmed</span>
            <span className="topbar-profile-role">Gym Owner</span>
          </div>
          <ChevronDown size={16} color="var(--color-text-muted)" />
        </div>
      </div>
    </header>
  )
}
