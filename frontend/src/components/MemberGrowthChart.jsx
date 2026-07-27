import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { memberGrowthData } from '../data/dummyData'
import './MemberGrowthChart.css'

export default function MemberGrowthChart() {
  return (
    <div className="growth-chart vip-card">
      <div className="growth-chart-header">
        <div>
          <h3 className="growth-chart-title">Member Growth</h3>
          <p className="growth-chart-sub">New total members per month — Year 2026</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={memberGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#26262c" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" stroke="#6b6b74" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#6b6b74" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip
            cursor={{ fill: 'rgba(212,175,55,0.06)' }}
            contentStyle={{
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="members" radius={[6, 6, 0, 0]}>
            {memberGrowthData.map((entry, index) => (
              <Cell
                key={entry.month}
                fill={index === memberGrowthData.length - 1 ? '#d4af37' : '#3a3a44'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
