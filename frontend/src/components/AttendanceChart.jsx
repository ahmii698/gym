import React from 'react'
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { attendanceData } from '../data/dummyData'
import './AttendanceChart.css'

export default function AttendanceChart() {
  const maxDay = attendanceData.reduce((max, d) => (d.checkins > max.checkins ? d : max), attendanceData[0])

  return (
    <div className="attendance-chart vip-card">
      <h3 className="attendance-title">Weekly Attendance</h3>
      <p className="attendance-sub">Check-ins per day, this week</p>

      <ResponsiveContainer width="100%" height={170}>
        <BarChart data={attendanceData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <XAxis dataKey="day" stroke="#6b6b74" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip
            cursor={{ fill: 'rgba(212,175,55,0.06)' }}
            contentStyle={{
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="checkins" radius={[6, 6, 6, 6]} barSize={22}>
            {attendanceData.map((entry) => (
              <Cell key={entry.day} fill={entry.day === maxDay.day ? '#d4af37' : '#2c2c34'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="attendance-footer">
        <span>Busiest day</span>
        <span className="attendance-footer-value">{maxDay.day} · {maxDay.checkins} check-ins</span>
      </div>
    </div>
  )
}
