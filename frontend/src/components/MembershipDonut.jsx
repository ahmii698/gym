import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { membershipPlanData } from '../data/dummyData'
import './MembershipDonut.css'

const total = membershipPlanData.reduce((sum, d) => sum + d.value, 0)

export default function MembershipDonut() {
  return (
    <div className="donut-card vip-card">
      <h3 className="donut-title">Membership Plans</h3>
      <p className="donut-sub">Distribution by plan type</p>

      <div className="donut-chart-wrap">
        <ResponsiveContainer width="100%" height={190}>
          <PieChart>
            <Pie
              data={membershipPlanData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={80}
              paddingAngle={3}
              stroke="none"
            >
              {membershipPlanData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center">
          <span className="donut-center-value">{total}</span>
          <span className="donut-center-label">Members</span>
        </div>
      </div>

      <div className="donut-legend">
        {membershipPlanData.map((d) => (
          <div className="donut-legend-item" key={d.name}>
            <span className="donut-legend-dot" style={{ background: d.color }} />
            <span className="donut-legend-name">{d.name}</span>
            <span className="donut-legend-value">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
