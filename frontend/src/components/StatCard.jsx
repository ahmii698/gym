import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import './StatCard.css'

export default function StatCard({ label, value, change, trend }) {
  const isUp = trend === 'up'
  return (
    <div className="stat-card">
      <p className="stat-card-label">{label}</p>
      <div className="stat-card-row">
        <h3 className="stat-card-value">{value}</h3>
        <span className={`stat-card-change ${isUp ? 'is-up' : 'is-down'}`}>
          {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {change}
        </span>
      </div>
    </div>
  )
}
