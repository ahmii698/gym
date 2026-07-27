import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { revenueData } from '../data/dummyData'
import './RevenueChart.css'

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p className="chart-tooltip-revenue">
          Revenue: PKR {(payload[0].value / 1000).toFixed(0)}k
        </p>
        <p className="chart-tooltip-expenses">
          Expenses: PKR {(payload[1].value / 1000).toFixed(0)}k
        </p>
      </div>
    )
  }
  return null
}

export default function RevenueChart() {
  return (
    <div className="revenue-chart vip-card">
      <div className="revenue-chart-header">
        <div>
          <h3 className="revenue-chart-title">Revenue vs Expenses</h3>
          <p className="revenue-chart-sub">Yearly financial performance</p>
        </div>
        <div className="revenue-chart-legend">
          <span><i className="dot dot-gold" /> Revenue</span>
          <span><i className="dot dot-muted" /> Expenses</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4af37" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#d4af37" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="mutedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b6b74" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#6b6b74" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#26262c" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" stroke="#6b6b74" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#6b6b74"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" stroke="#d4af37" strokeWidth={2.5} fill="url(#goldFill)" />
          <Area type="monotone" dataKey="expenses" stroke="#6b6b74" strokeWidth={2} fill="url(#mutedFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
