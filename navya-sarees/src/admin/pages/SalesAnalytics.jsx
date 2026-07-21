import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import '../AdminApp.css'
import './InventoryManager.css'
import './SalesAnalytics.css'

const monthlySales = [
  { month: 'Jan', revenue: 185000, orders: 124, returns: 8 },
  { month: 'Feb', revenue: 210000, orders: 140, returns: 6 },
  { month: 'Mar', revenue: 290000, orders: 193, returns: 12 },
  { month: 'Apr', revenue: 240000, orders: 160, returns: 9 },
  { month: 'May', revenue: 320000, orders: 213, returns: 14 },
  { month: 'Jun', revenue: 375000, orders: 250, returns: 18 },
  { month: 'Jul', revenue: 420000, orders: 284, returns: 11 },
]

const categoryRevenue = [
  { name: 'Silk Sarees', revenue: 1820000, percent: 43 },
  { name: 'Bridal Collection', revenue: 980000, percent: 23 },
  { name: 'Cotton Sarees', revenue: 640000, percent: 15 },
  { name: 'Ready to Wear', revenue: 510000, percent: 12 },
  { name: 'Others', revenue: 290000, percent: 7 },
]

const topRegions = [
  { city: 'Mumbai', orders: 284, revenue: '₹8.2L' },
  { city: 'Delhi', orders: 198, revenue: '₹5.7L' },
  { city: 'Bengaluru', orders: 176, revenue: '₹4.9L' },
  { city: 'Chennai', orders: 142, revenue: '₹4.1L' },
  { city: 'Hyderabad', orders: 128, revenue: '₹3.6L' },
  { city: 'Pune', orders: 94, revenue: '₹2.8L' },
]

const maxRev = Math.max(...monthlySales.map(m => m.revenue))

export default function SalesAnalytics() {
  return (
    <div className="sales-analytics">
      <div className="admin-page-header">
        <h1>Sales & Analytics</h1>
        <p>Deep dive into your store's performance, top categories, and customer trends.</p>
      </div>

      {/* KPIs */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon gold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹42L</div>
            <div className="stat-label">Total Revenue (YTD)</div>
            <div className="stat-change up">↑ 24% vs last year</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon rani">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">1,364</div>
            <div className="stat-label">Total Orders (YTD)</div>
            <div className="stat-change up">↑ 31% vs last year</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹3,080</div>
            <div className="stat-label">Avg. Order Value</div>
            <div className="stat-change up">↑ 8% vs last year</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon aubergine">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9"/><path d="M21 3v6h-6"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">78</div>
            <div className="stat-label">Returns (YTD)</div>
            <div className="stat-change down">5.7% return rate</div>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        {/* Monthly Revenue Chart */}
        <div className="admin-card chart-card" style={{ gridColumn: '1 / -1', height: '400px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>Monthly Revenue & Orders</h2>
            <p style={{ fontSize: '0.78rem', color: '#6b4450' }}>Jan – Jul 2026</p>
          </div>
          <div style={{ flex: 1, minHeight: 0, width: '100%', overflow: 'hidden' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySales} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(43,10,18,0.1)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b4450' }} />
                <YAxis yAxisId="left" orientation="left" stroke="#C89B3C" axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} tick={{ fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#0B6E63" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip cursor={{ fill: 'rgba(200,155,60,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" />
                <Bar yAxisId="left" dataKey="revenue" name="Revenue (₹)" fill="#C89B3C" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="orders" name="Orders" fill="#0B6E63" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Revenue by Category</h2>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '250px', width: '100%', overflow: 'hidden' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryRevenue}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="revenue"
                >
                  {categoryRevenue.map((entry, index) => {
                    const colors = ['#C81E5C', '#C89B3C', '#0B6E63', '#4A1942', '#6b4450']
                    return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  })}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="category-breakdown" style={{ marginTop: '1rem' }}>
            {categoryRevenue.map((cat, i) => {
              const colors = ['#C81E5C', '#C89B3C', '#0B6E63', '#4A1942', '#6b4450']
              return (
                <div key={i} className="cat-row" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: colors[i] }}></div>
                    <span style={{ fontWeight: 500 }}>{cat.name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <span style={{ color: '#6b4450' }}>₹{(cat.revenue/100000).toFixed(1)}L</span>
                    <span style={{ fontWeight: 600, color: colors[i] }}>{cat.percent}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Cities */}
        <div className="admin-card">
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Top Cities</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>City</th>
                  <th>Orders</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topRegions.map((r, i) => (
                  <tr key={i}>
                    <td style={{ color: '#6b4450', fontSize: '0.8rem' }}>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{r.city}</td>
                    <td>{r.orders}</td>
                    <td style={{ fontWeight: 600, color: '#0B6E63' }}>{r.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Comparison Table */}
        <div className="admin-card">
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: '1.25rem' }}>Monthly Breakdown</h2>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Revenue</th>
                  <th>Orders</th>
                  <th>Returns</th>
                  <th>Avg. Order</th>
                </tr>
              </thead>
              <tbody>
                {monthlySales.map(m => (
                  <tr key={m.month}>
                    <td style={{ fontWeight: 600 }}>{m.month}</td>
                    <td style={{ fontWeight: 600, color: '#0B6E63' }}>₹{(m.revenue/1000).toFixed(0)}K</td>
                    <td>{m.orders}</td>
                    <td style={{ color: '#C81E5C' }}>{m.returns}</td>
                    <td>₹{Math.round(m.revenue / m.orders).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
