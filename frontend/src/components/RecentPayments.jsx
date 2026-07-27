import React from 'react'
import { recentPayments } from '../data/dummyData'
import './RecentPayments.css'

const statusClass = {
  Paid: 'badge-paid',
  Pending: 'badge-pending',
  Overdue: 'badge-overdue',
}

export default function RecentPayments() {
  return (
    <div className="payments-card vip-card">
      <div className="payments-header">
        <h3 className="payments-title">Recent Payments</h3>
        <button className="payments-view-all">View all</button>
      </div>

      <div className="payments-list">
        {recentPayments.map((p) => (
          <div className="payment-row" key={p.id}>
            <div className="payment-avatar">{p.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</div>
            <div className="payment-info">
              <span className="payment-name">{p.name}</span>
              <span className="payment-plan">{p.plan}</span>
            </div>
            <div className="payment-amount-col">
              <span className="payment-amount">{p.amount}</span>
              <span className="payment-date">{p.date}</span>
            </div>
            <span className={`payment-badge ${statusClass[p.status]}`}>{p.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
