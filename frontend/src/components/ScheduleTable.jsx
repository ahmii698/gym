import React from 'react'
import { todaySchedule } from '../data/dummyData'
import './ScheduleTable.css'

export default function ScheduleTable() {
  return (
    <div className="schedule-card vip-card">
      <div className="schedule-header">
        <div>
          <h3 className="schedule-title">Today's Class Schedule</h3>
          <p className="schedule-sub">27 July 2026</p>
        </div>
        <button className="schedule-view-all">View all</button>
      </div>

      <table className="schedule-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Class</th>
            <th>Trainer</th>
            <th>Slots</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {todaySchedule.map((row) => (
            <tr key={row.id}>
              <td className="schedule-time">{row.time}</td>
              <td>{row.className}</td>
              <td className="schedule-trainer">{row.trainer}</td>
              <td>{row.slots}</td>
              <td>
                <span className={`schedule-badge ${row.status === 'Full' ? 'badge-full' : 'badge-open'}`}>
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
