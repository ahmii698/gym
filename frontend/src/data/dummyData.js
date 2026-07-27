// =========================================================
// DUMMY DATA — abhi ke liye fake data hai taake dashboard bhara hua dikhe.
// Jab backend ready ho, in arrays ki jagah API response use kar lena.
// =========================================================

export const statCards = [
  { id: 1, label: 'Total Members', value: '1,540', change: '+8.2%', trend: 'up' },
  { id: 2, label: 'Active Today', value: '312', change: '+4.1%', trend: 'up' },
  { id: 3, label: 'New Sign-ups', value: '76', change: '+12.5%', trend: 'up' },
  { id: 4, label: 'Revenue (MTD)', value: 'PKR 2.4M', change: '+6.7%', trend: 'up' },
  { id: 5, label: 'Cancellations', value: '9', change: '-2.3%', trend: 'down' },
]

export const revenueData = [
  { month: 'Jan', revenue: 1450000, expenses: 620000 },
  { month: 'Feb', revenue: 1680000, expenses: 640000 },
  { month: 'Mar', revenue: 1590000, expenses: 610000 },
  { month: 'Apr', revenue: 1820000, expenses: 700000 },
  { month: 'May', revenue: 2010000, expenses: 720000 },
  { month: 'Jun', revenue: 1940000, expenses: 690000 },
  { month: 'Jul', revenue: 2200000, expenses: 750000 },
  { month: 'Aug', revenue: 2100000, expenses: 730000 },
  { month: 'Sep', revenue: 2260000, expenses: 760000 },
  { month: 'Oct', revenue: 2400000, expenses: 780000 },
  { month: 'Nov', revenue: 2350000, expenses: 770000 },
  { month: 'Dec', revenue: 2500000, expenses: 800000 },
]

export const memberGrowthData = [
  { month: 'Jan', members: 980 },
  { month: 'Feb', members: 1040 },
  { month: 'Mar', members: 1090 },
  { month: 'Apr', members: 1150 },
  { month: 'May', members: 1210 },
  { month: 'Jun', members: 1260 },
  { month: 'Jul', members: 1320 },
  { month: 'Aug', members: 1370 },
  { month: 'Sep', members: 1420 },
  { month: 'Oct', members: 1470 },
  { month: 'Nov', members: 1510 },
  { month: 'Dec', members: 1540 },
]

export const membershipPlanData = [
  { name: 'Basic', value: 620, color: '#60a5fa' },
  { name: 'Premium', value: 540, color: '#d4af37' },
  { name: 'VIP', value: 260, color: '#a78bfa' },
  { name: 'Student', value: 120, color: '#34d399' },
]

export const attendanceData = [
  { day: 'Mon', checkins: 210 },
  { day: 'Tue', checkins: 260 },
  { day: 'Wed', checkins: 300 },
  { day: 'Thu', checkins: 245 },
  { day: 'Fri', checkins: 320 },
  { day: 'Sat', checkins: 380 },
  { day: 'Sun', checkins: 180 },
]

export const todaySchedule = [
  { id: 1, time: '06:00 AM', className: 'Morning Cardio Blast', trainer: 'Ahmed Raza', slots: '18/20', status: 'Full' },
  { id: 2, time: '08:00 AM', className: 'Strength & Conditioning', trainer: 'Bilal Khan', slots: '12/15', status: 'Open' },
  { id: 3, time: '10:00 AM', className: 'Yoga & Mobility', trainer: 'Sara Malik', slots: '9/15', status: 'Open' },
  { id: 4, time: '05:00 PM', className: 'CrossFit VIP', trainer: 'Hamza Sheikh', slots: '10/10', status: 'Full' },
  { id: 5, time: '07:00 PM', className: 'Zumba Dance', trainer: 'Ayesha Noor', slots: '22/25', status: 'Open' },
]

export const recentPayments = [
  { id: 1, name: 'Usman Tariq', plan: 'VIP Yearly', amount: 'PKR 85,000', date: '25 Jul', status: 'Paid' },
  { id: 2, name: 'Fatima Iqbal', plan: 'Premium Monthly', amount: 'PKR 8,500', date: '25 Jul', status: 'Paid' },
  { id: 3, name: 'Zain Abbas', plan: 'Basic Monthly', amount: 'PKR 4,000', date: '24 Jul', status: 'Pending' },
  { id: 4, name: 'Hina Shah', plan: 'Premium Quarterly', amount: 'PKR 22,000', date: '24 Jul', status: 'Paid' },
  { id: 5, name: 'Omar Farooq', plan: 'Student Monthly', amount: 'PKR 2,500', date: '23 Jul', status: 'Overdue' },
]

export const trainers = [
  { id: 1, name: 'Ahmed Raza', role: 'Head Trainer', clients: 34, rating: 4.9 },
  { id: 2, name: 'Sara Malik', role: 'Yoga Instructor', clients: 21, rating: 4.8 },
  { id: 3, name: 'Bilal Khan', role: 'Strength Coach', clients: 28, rating: 4.7 },
  { id: 4, name: 'Ayesha Noor', role: 'Zumba Instructor', clients: 19, rating: 4.9 },
]

export const expiringMemberships = [
  { id: 1, name: 'Kamran Ali', plan: 'Premium', expiresIn: '2 days' },
  { id: 2, name: 'Nida Farooq', plan: 'VIP', expiresIn: '3 days' },
  { id: 3, name: 'Talha Aslam', plan: 'Basic', expiresIn: '5 days' },
  { id: 4, name: 'Mahnoor Sheikh', plan: 'Premium', expiresIn: '6 days' },
]

export const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'members', label: 'Members' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'classes', label: 'Classes & Schedule' },
  { id: 'payments', label: 'Payments' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
]
