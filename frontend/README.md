# IRON VAULT — Gym Management Dashboard (Frontend)

Black + Gold VIP theme wala React dashboard, Vite ke saath banaya gaya hai.

## Folder structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              → entry point
│   ├── App.jsx / App.css     → overall layout (sidebar + topbar + dashboard)
│   ├── styles/
│   │   └── global.css        → SAARI website ka color theme yahan hai
│   ├── data/
│   │   └── dummyData.js      → dummy/fake data (baad me API se replace karna)
│   └── components/
│       ├── Sidebar.jsx / Sidebar.css
│       ├── Topbar.jsx / Topbar.css
│       ├── StatCard.jsx / StatCard.css
│       ├── RevenueChart.jsx / RevenueChart.css
│       ├── MemberGrowthChart.jsx / MemberGrowthChart.css
│       ├── MembershipDonut.jsx / MembershipDonut.css
│       ├── AttendanceChart.jsx / AttendanceChart.css
│       ├── ScheduleTable.jsx / ScheduleTable.css
│       ├── RecentPayments.jsx / RecentPayments.css
│       ├── TrainerList.jsx / TrainerList.css
│       ├── ExpiringMemberships.jsx / ExpiringMemberships.css
│       └── Dashboard.jsx / Dashboard.css
```

Har component ki apni JSX aur apni CSS file hai — jaisa bola gaya tha.
`global.css` mein saare colors CSS variables ki shakal mein hain, wahan se poori site ka color change ho sakta hai.

## Setup — kaise chalayein

1. **Node.js install karo** (agar nahi hai): https://nodejs.org (LTS version le lena)
   Terminal mein check karo: `node -v`

2. Yeh poora `frontend` folder apne `gym` folder ke andar rakho (jaisa aapne banaya hai):
   ```
   gym/
   ├── frontend/   ← yeh wala
   └── backend/    ← aap baad mein banayenge
   ```

3. Terminal `frontend` folder ke andar khol kar yeh commands chalao:
   ```
   npm install
   npm run dev
   ```

4. Terminal mein ek link milega, usually:
   ```
   http://localhost:5173
   ```
   Browser mein khol lo — dashboard dikh jayega.

## Next steps (jab backend ready ho)

- `src/data/dummyData.js` mein jo fake arrays hain (statCards, revenueData, wagera),
  unki jagah `fetch()` ya `axios` se apne backend API ka response use kar lena.
- Har component apni props se data leta hai, isliye data source badalne se
  UI code touch nahi karna paray ga.
