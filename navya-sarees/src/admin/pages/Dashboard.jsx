import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, YAxis } from 'recharts'
import '../AdminApp.css'
import './Dashboard.css'

const weeklySalesData = [
  { day: 'Mon', revenue: 45000 },
  { day: 'Tue', revenue: 52000 },
  { day: 'Wed', revenue: 38000 },
  { day: 'Thu', revenue: 65000 },
  { day: 'Fri', revenue: 84000 },
  { day: 'Sat', revenue: 120000 },
  { day: 'Sun', revenue: 105000 },
]

const recentOrders = [
  { id: '#NS-4821', customer: 'Priya Sharma', product: 'Kanjeevaram Silk Saree', amount: '₹24,999', status: 'delivered', date: 'Jul 19, 2026' },
  { id: '#NS-4820', customer: 'Anita Verma', product: 'Banarasi Handloom Saree', amount: '₹18,999', status: 'shipped', date: 'Jul 19, 2026' },
  { id: '#NS-4819', customer: 'Rekha Patel', product: 'Tissue Silk Bridal Saree', amount: '₹34,999', status: 'processing', date: 'Jul 18, 2026' },
  { id: '#NS-4818', customer: 'Sunita Mehta', product: 'Paithani Cotton Saree', amount: '₹8,999', status: 'pending', date: 'Jul 18, 2026' },
  { id: '#NS-4817', customer: 'Deepa Nair', product: 'Chiffon Party Wear', amount: '₹6,999', status: 'delivered', date: 'Jul 17, 2026' },
]

const topProducts = [
  { name: 'Kanjeevaram Silk Saree', sold: 48, revenue: '₹11.9L', stock: 12 },
  { name: 'Banarasi Handloom', sold: 36, revenue: '₹6.8L', stock: 8 },
  { name: 'Tissue Silk Bridal', sold: 21, revenue: '₹7.3L', stock: 3 },
  { name: 'Paithani Classic', sold: 64, revenue: '₹5.7L', stock: 22 },
  { name: 'Chiffon Party Wear', sold: 89, revenue: '₹6.2L', stock: 0 },
]

const lowStockAlerts = [
  { name: 'Tissue Silk Bridal Saree', stock: 3, threshold: 5 },
  { name: 'Banarasi Handloom Saree', stock: 8, threshold: 10 },
  { name: 'Chiffon Party Wear Saree', stock: 0, threshold: 5 },
]

const topCustomers = [
  { name: 'Rekha Patel', spend: '₹2.48L', orders: 12, city: 'Ahmedabad' },
  { name: 'Meena Iyer', spend: '₹1.56L', orders: 9, city: 'Hyderabad' },
  { name: 'Priya Sharma', spend: '₹1.24L', orders: 8, city: 'Mumbai' }
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="admin-page-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with Navya Sarees today.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon gold">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹4.2L</div>
            <div className="stat-label">Revenue (Month)</div>
            <div className="stat-change up">↑ 18% vs last month</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon rani">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">284</div>
            <div className="stat-label">Orders (Month)</div>
            <div className="stat-change up">↑ 12% vs last month</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">1,842</div>
            <div className="stat-label">Total Customers</div>
            <div className="stat-change up">↑ 42 new this week</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon aubergine">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">156</div>
            <div className="stat-label">Products in Stock</div>
            <div className="stat-change down">3 low stock alerts</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon ink">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹1,478</div>
            <div className="stat-label">Avg. Order Value</div>
            <div className="stat-change up">↑ 5% vs last month</div>
          </div>
        </div>
      </div>

      {/* Top Performers Highlight */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #2B0A12, #4A1942)', color: 'white', border: 'none' }}>
          <div className="stat-info" style={{ color: 'white' }}>
            <div className="stat-label" style={{ color: 'rgba(255,255,255,0.8)' }}>🏆 Top Selling Item (Revenue)</div>
            <div className="stat-value" style={{ color: 'white', fontSize: '1.3rem', marginTop: '0.5rem' }}>Kanjeevaram Silk Saree</div>
            <div className="stat-change up" style={{ color: '#E8B95C' }}>₹11.9L Generated</div>
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #0B6E63, #09594F)', color: 'white', border: 'none' }}>
          <div className="stat-info" style={{ color: 'white' }}>
            <div className="stat-label" style={{ color: 'rgba(255,255,255,0.8)' }}>🔥 Most Popular Item (Units)</div>
            <div className="stat-value" style={{ color: 'white', fontSize: '1.3rem', marginTop: '0.5rem' }}>Chiffon Party Wear</div>
            <div className="stat-change up" style={{ color: '#AEE5DF' }}>89 Units Sold</div>
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #C89B3C, #A67B28)', color: 'white', border: 'none' }}>
          <div className="stat-info" style={{ color: 'white' }}>
            <div className="stat-label" style={{ color: 'rgba(255,255,255,0.9)' }}>👑 Top Customer</div>
            <div className="stat-value" style={{ color: 'white', fontSize: '1.3rem', marginTop: '0.5rem' }}>Rekha Patel</div>
            <div className="stat-change up" style={{ color: '#fff' }}>₹2.48L Total Spend (12 Orders)</div>
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ marginBottom: '2rem', height: '300px', display: 'flex', flexDirection: 'column' }}>
        <div className="card-header">
          <h2>Weekly Revenue Trend</h2>
          <span style={{ fontSize: '0.85rem', color: '#0B6E63', fontWeight: 600 }}>+14% this week</span>
        </div>
        <div style={{ flex: 1, minHeight: 0, marginTop: '1rem', width: '100%', overflow: 'hidden' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklySalesData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b4450' }} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} tick={{ fontSize: 12, fill: '#6b4450' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
              />
              <Line type="monotone" dataKey="revenue" stroke="#C89B3C" strokeWidth={3} dot={{ r: 4, fill: '#C89B3C', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Recent Orders */}
        <div className="admin-card dashboard-orders">
          <div className="card-header">
            <h2>Recent Orders</h2>
            <span className="card-badge">12 New</span>
          </div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id}>
                    <td><code style={{ fontSize: '0.8rem', color: '#C89B3C', background: 'rgba(200,155,60,0.1)', padding: '2px 6px', borderRadius: '3px' }}>{order.id}</code></td>
                    <td style={{ fontWeight: 500 }}>{order.customer}</td>
                    <td style={{ color: '#6b4450' }}>{order.product}</td>
                    <td style={{ fontWeight: 600 }}>{order.amount}</td>
                    <td><span className={`status-badge ${order.status}`}>{order.status}</span></td>
                    <td style={{ color: '#6b4450', fontSize: '0.8rem' }}>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-right-col">
          {/* Low Stock Alerts */}
          <div className="admin-card">
            <div className="card-header">
              <h2>Stock Alerts</h2>
              <span className="card-badge alert">⚠ 3 Items</span>
            </div>
            <div className="stock-alerts">
              {lowStockAlerts.map((item, i) => (
                <div key={i} className="stock-alert-item">
                  <div className="stock-alert-info">
                    <div className="stock-alert-name">{item.name}</div>
                    <div className="stock-alert-qty">
                      <span className={item.stock === 0 ? 'qty-out' : 'qty-low'}>{item.stock} left</span>
                    </div>
                  </div>
                  <div className="stock-bar-wrapper">
                    <div className="stock-bar">
                      <div className="stock-bar-fill" style={{ width: `${Math.min(100, (item.stock / 20) * 100)}%`, background: item.stock === 0 ? '#C81E5C' : '#C89B3C' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="admin-card">
            <div className="card-header">
              <h2>Top Products</h2>
            </div>
            <div className="top-products-list">
              {topProducts.map((p, i) => (
                <div key={i} className="top-product-item">
                  <span className="top-rank">{i + 1}</span>
                  <div className="top-product-info">
                    <div className="top-product-name">{p.name}</div>
                    <div className="top-product-meta">{p.sold} sold · {p.revenue}</div>
                  </div>
                  <span className={`status-badge ${p.stock === 0 ? 'out-of-stock' : p.stock < 5 ? 'low-stock' : 'in-stock'}`}>
                    {p.stock === 0 ? 'OOS' : p.stock < 5 ? 'Low' : p.stock}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Customers */}
          <div className="admin-card">
            <div className="card-header">
              <h2>Top Customers</h2>
            </div>
            <div className="top-products-list">
              {topCustomers.map((c, i) => (
                <div key={i} className="top-product-item">
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#C81E5C', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0 }}>
                    {c.name.charAt(0)}
                  </div>
                  <div className="top-product-info">
                    <div className="top-product-name">{c.name}</div>
                    <div className="top-product-meta">{c.orders} orders · {c.city}</div>
                  </div>
                  <div style={{ fontWeight: 600, color: '#0B6E63', fontSize: '0.875rem' }}>
                    {c.spend}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
