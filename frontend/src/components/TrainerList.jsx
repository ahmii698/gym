import React from 'react'
import { Star } from 'lucide-react'
import { trainers } from '../data/dummyData'
import './TrainerList.css'

export default function TrainerList() {
  return (
    <div className="trainers-card vip-card">
      <h3 className="trainers-title">Top Trainers</h3>
      <p className="trainers-sub">Based on client load this month</p>

      <div className="trainers-list">
        {trainers.map((t) => (
          <div className="trainer-row" key={t.id}>
            <div className="trainer-avatar">{t.name.split(' ').map((n) => n[0]).join('')}</div>
            <div className="trainer-info">
              <span className="trainer-name">{t.name}</span>
              <span className="trainer-role">{t.role}</span>
            </div>
            <div className="trainer-stats">
              <span className="trainer-clients">{t.clients} clients</span>
              <span className="trainer-rating">
                <Star size={12} fill="#d4af37" color="#d4af37" /> {t.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
