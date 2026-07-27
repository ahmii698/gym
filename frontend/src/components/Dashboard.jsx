import React from 'react'
import StatCard from './StatCard'
import RevenueChart from './RevenueChart'
import MembershipDonut from './MembershipDonut'
import MemberGrowthChart from './MemberGrowthChart'
import AttendanceChart from './AttendanceChart'
import ScheduleTable from './ScheduleTable'
import RecentPayments from './RecentPayments'
import TrainerList from './TrainerList'
import ExpiringMemberships from './ExpiringMemberships'
import { statCards } from '../data/dummyData'
import './Dashboard.css'

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* Row 1: Stat cards */}
      <div className="dashboard-row stat-row">
        {statCards.map((s) => (
          <StatCard key={s.id} label={s.label} value={s.value} change={s.change} trend={s.trend} />
        ))}
      </div>

      {/* Row 2: Revenue chart + Membership donut */}
      <div className="dashboard-row">
        <RevenueChart />
        <MembershipDonut />
      </div>

      {/* Row 3: Member growth chart + Attendance chart */}
      <div className="dashboard-row">
        <MemberGrowthChart />
        <AttendanceChart />
      </div>

      {/* Row 4: Schedule table + Recent payments */}
      <div className="dashboard-row">
        <ScheduleTable />
        <RecentPayments />
      </div>

      {/* Row 5: Trainers + Expiring memberships */}
      <div className="dashboard-row">
        <TrainerList />
        <ExpiringMemberships />
      </div>
    </div>
  )
}
