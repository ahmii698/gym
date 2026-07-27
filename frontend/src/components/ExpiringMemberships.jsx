import React from 'react'
import { AlertTriangle } from 'lucide-react'
import { expiringMemberships } from '../data/dummyData'
import './ExpiringMemberships.css'

export default function ExpiringMemberships() {
  return (
    <div className="expiring-card vip-card">
      <div className="expiring-header">
        <AlertTriangle size={16} color="var(--color-gold)" />
        <h3 className="expiring-title">Expiring Soon</h3>
      </div>
      <p className="expiring-sub">Members whose plan ends within 7 days</p>

      <div className="expiring-list">
        {expiringMemberships.map((m) => (
          <div className="expiring-row" key={m.id}>
            <div className="expiring-info">
              <span className="expiring-name">{m.name}</span>
              <span className="expiring-plan">{m.plan} Plan</span>
            </div>
            <span className="expiring-days">{m.expiresIn}</span>
          </div>
        ))}
      </div>

      <button className="expiring-remind-btn">Send Renewal Reminders</button>
    </div>
  )
}
