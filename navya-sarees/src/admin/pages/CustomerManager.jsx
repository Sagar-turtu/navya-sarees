import { useState } from 'react'
import '../AdminApp.css'
import './InventoryManager.css'

const customers = [
  { id: 1, name: 'Priya Sharma', email: 'priya@gmail.com', phone: '+91 98765 43210', city: 'Mumbai', orders: 8, totalSpend: 124892, lastOrder: 'Jul 19', status: 'active', wishlist: 4 },
  { id: 2, name: 'Anita Verma', email: 'anita.v@gmail.com', phone: '+91 87654 32109', city: 'Delhi', orders: 5, totalSpend: 89420, lastOrder: 'Jul 19', status: 'active', wishlist: 2 },
  { id: 3, name: 'Rekha Patel', email: 'rekha.p@yahoo.com', phone: '+91 76543 21098', city: 'Ahmedabad', orders: 12, totalSpend: 248000, lastOrder: 'Jul 18', status: 'vip', wishlist: 7 },
  { id: 4, name: 'Sunita Mehta', email: 'sunita.m@gmail.com', phone: '+91 65432 10987', city: 'Pune', orders: 2, totalSpend: 17998, lastOrder: 'Jul 18', status: 'active', wishlist: 1 },
  { id: 5, name: 'Deepa Nair', email: 'deepa.n@gmail.com', phone: '+91 54321 09876', city: 'Kochi', orders: 6, totalSpend: 78440, lastOrder: 'Jul 17', status: 'active', wishlist: 3 },
  { id: 6, name: 'Kavitha R', email: 'kavi.r@gmail.com', phone: '+91 43210 98765', city: 'Chennai', orders: 1, totalSpend: 15999, lastOrder: 'Jul 17', status: 'inactive', wishlist: 0 },
  { id: 7, name: 'Meena Iyer', email: 'meena.i@gmail.com', phone: '+91 32109 87654', city: 'Hyderabad', orders: 9, totalSpend: 156780, lastOrder: 'Jul 16', status: 'vip', wishlist: 5 },
  { id: 8, name: 'Geetha S', email: 'geetha.s@gmail.com', phone: '+91 21098 76543', city: 'Bengaluru', orders: 3, totalSpend: 34990, lastOrder: 'Jul 16', status: 'active', wishlist: 2 },
]

const statusColor = { active: 'in-stock', vip: 'shipped', inactive: 'out-of-stock' }

export default function CustomerManager() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const filtered = customers.filter(c => {
    const match = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search)
    const status = filterStatus === 'all' || c.status === filterStatus
    return match && status
  })

  return (
    <div className="customer-manager">
      <div className="admin-page-header">
        <h1>Customer Manager</h1>
        <p>View customer profiles, order history, and engagement data.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">1,842</div>
            <div className="stat-label">Total Customers</div>
            <div className="stat-change up">↑ 42 this week</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon gold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">124</div>
            <div className="stat-label">VIP Customers</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon rani">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">3,240</div>
            <div className="stat-label">Wishlist Items</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon aubergine">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹8,420</div>
            <div className="stat-label">Avg. Customer LTV</div>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="admin-filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="all">All Customers</option>
            <option value="vip">VIP</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>City</th>
                <th>Orders</th>
                <th>Total Spend</th>
                <th>Last Order</th>
                <th>Wishlist</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #C81E5C, #4A1942)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
                        {c.name.charAt(0)}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{c.name}</div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.8rem' }}>{c.email}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6b4450' }}>{c.phone}</div>
                  </td>
                  <td style={{ fontSize: '0.82rem' }}>{c.city}</td>
                  <td style={{ textAlign: 'center', fontWeight: 600 }}>{c.orders}</td>
                  <td style={{ fontWeight: 600, color: '#0B6E63' }}>₹{c.totalSpend.toLocaleString()}</td>
                  <td style={{ fontSize: '0.8rem', color: '#6b4450' }}>{c.lastOrder}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'center', fontSize: '0.82rem' }}>
                      ❤ {c.wishlist}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${statusColor[c.status]}`}>
                      {c.status === 'vip' ? '⭐ VIP' : c.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn view" onClick={() => setSelectedCustomer(c)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="modal-overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
            <div className="modal-header">
              <h2>{selectedCustomer.name}</h2>
              <button className="modal-close" onClick={() => setSelectedCustomer(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #C81E5C, #4A1942)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.25rem', flexShrink: 0 }}>
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{selectedCustomer.name}</div>
                  <span className={`status-badge ${statusColor[selectedCustomer.status]}`}>{selectedCustomer.status === 'vip' ? '⭐ VIP' : selectedCustomer.status}</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { label: 'Email', val: selectedCustomer.email },
                  { label: 'Phone', val: selectedCustomer.phone },
                  { label: 'City', val: selectedCustomer.city },
                  { label: 'Last Order', val: selectedCustomer.lastOrder },
                  { label: 'Total Orders', val: selectedCustomer.orders },
                  { label: 'Total Spend', val: `₹${selectedCustomer.totalSpend.toLocaleString()}` },
                  { label: 'Wishlist Items', val: selectedCustomer.wishlist },
                  { label: 'Avg Order Value', val: `₹${Math.round(selectedCustomer.totalSpend / selectedCustomer.orders).toLocaleString()}` },
                ].map(f => (
                  <div key={f.label}>
                    <div style={{ fontSize: '0.7rem', color: '#6b4450', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{f.label}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#2B0A12' }}>{f.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
