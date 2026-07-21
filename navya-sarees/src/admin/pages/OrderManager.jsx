import { useState } from 'react'
import '../AdminApp.css'
import './InventoryManager.css'

const ordersData = [
  { id: '#NS-4821', customer: 'Priya Sharma', email: 'priya@gmail.com', phone: '+91 98765 43210', product: 'Kanjeevaram Silk Saree', qty: 1, amount: 24999, status: 'delivered', date: 'Jul 19, 2026', city: 'Mumbai', payment: 'UPI' },
  { id: '#NS-4820', customer: 'Anita Verma', email: 'anita.v@gmail.com', phone: '+91 87654 32109', product: 'Banarasi Handloom Saree', qty: 2, amount: 37998, status: 'shipped', date: 'Jul 19, 2026', city: 'Delhi', payment: 'Credit Card' },
  { id: '#NS-4819', customer: 'Rekha Patel', email: 'rekha.p@yahoo.com', phone: '+91 76543 21098', product: 'Tissue Silk Bridal Saree', qty: 1, amount: 34999, status: 'processing', date: 'Jul 18, 2026', city: 'Ahmedabad', payment: 'Net Banking' },
  { id: '#NS-4818', customer: 'Sunita Mehta', email: 'sunita.m@gmail.com', phone: '+91 65432 10987', product: 'Paithani Cotton Saree', qty: 1, amount: 8999, status: 'pending', date: 'Jul 18, 2026', city: 'Pune', payment: 'COD' },
  { id: '#NS-4817', customer: 'Deepa Nair', email: 'deepa.n@gmail.com', phone: '+91 54321 09876', product: 'Chiffon Party Wear', qty: 3, amount: 20997, status: 'delivered', date: 'Jul 17, 2026', city: 'Kochi', payment: 'UPI' },
  { id: '#NS-4816', customer: 'Kavitha R', email: 'kavi.r@gmail.com', phone: '+91 43210 98765', product: 'Banarasi Silk Saree', qty: 1, amount: 15999, status: 'cancelled', date: 'Jul 17, 2026', city: 'Chennai', payment: 'UPI' },
  { id: '#NS-4815', customer: 'Meena Iyer', email: 'meena.i@gmail.com', phone: '+91 32109 87654', product: 'Handloom Cotton Saree', qty: 2, amount: 9998, status: 'shipped', date: 'Jul 16, 2026', city: 'Hyderabad', payment: 'Debit Card' },
  { id: '#NS-4814', customer: 'Geetha S', email: 'geetha.s@gmail.com', phone: '+91 21098 76543', product: 'Georgette Printed Saree', qty: 1, amount: 3999, status: 'delivered', date: 'Jul 16, 2026', city: 'Bengaluru', payment: 'UPI' },
]

const statusFlow = ['pending', 'processing', 'shipped', 'delivered']

export default function OrderManager() {
  const [orders, setOrders] = useState(ordersData)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const filtered = orders.filter(o => {
    const matchSearch = o.id.includes(search) || o.customer.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || o.status === filterStatus
    return matchSearch && matchStatus
  })

  const updateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    if (selectedOrder?.id === orderId) setSelectedOrder(prev => ({ ...prev, status: newStatus }))
  }

  return (
    <div className="order-manager">
      <div className="admin-page-header">
        <h1>Order Management</h1>
        <p>View, track, and update all customer orders in real-time.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {[
          { label: 'Total Orders', val: orders.length, icon: 'rani' },
          { label: 'Pending', val: orders.filter(o => o.status === 'pending').length, icon: 'gold' },
          { label: 'Processing', val: orders.filter(o => o.status === 'processing').length, icon: 'aubergine' },
          { label: 'Shipped', val: orders.filter(o => o.status === 'shipped').length, icon: 'teal' },
          { label: 'Delivered', val: orders.filter(o => o.status === 'delivered').length, icon: 'ink' },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon ${s.icon}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-value">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input placeholder="Search order ID or customer..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="admin-filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>City</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id}>
                  <td><code style={{ fontSize: '0.8rem', color: '#C89B3C', background: 'rgba(200,155,60,0.1)', padding: '2px 6px', borderRadius: '3px' }}>{order.id}</code></td>
                  <td style={{ fontWeight: 500 }}>{order.customer}</td>
                  <td style={{ color: '#6b4450', fontSize: '0.82rem' }}>{order.product}</td>
                  <td style={{ textAlign: 'center' }}>{order.qty}</td>
                  <td style={{ fontWeight: 600 }}>₹{order.amount.toLocaleString()}</td>
                  <td style={{ fontSize: '0.8rem' }}>{order.payment}</td>
                  <td style={{ fontSize: '0.82rem' }}>{order.city}</td>
                  <td><span className={`status-badge ${order.status}`}>{order.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="action-btn view" onClick={() => setSelectedOrder(order)}>Details</button>
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <button className="action-btn edit" onClick={() => {
                          const idx = statusFlow.indexOf(order.status)
                          if (idx < statusFlow.length - 1) updateStatus(order.id, statusFlow[idx + 1])
                        }}>
                          → {statusFlow[statusFlow.indexOf(order.status) + 1] || ''}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
            <div className="modal-header">
              <h2>Order {selectedOrder.id}</h2>
              <button className="modal-close" onClick={() => setSelectedOrder(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                {[
                  { label: 'Customer', val: selectedOrder.customer },
                  { label: 'Email', val: selectedOrder.email },
                  { label: 'Phone', val: selectedOrder.phone },
                  { label: 'City', val: selectedOrder.city },
                  { label: 'Product', val: selectedOrder.product },
                  { label: 'Qty', val: selectedOrder.qty },
                  { label: 'Amount', val: `₹${selectedOrder.amount.toLocaleString()}` },
                  { label: 'Payment', val: selectedOrder.payment },
                  { label: 'Date', val: selectedOrder.date },
                ].map(f => (
                  <div key={f.label}>
                    <div style={{ fontSize: '0.7rem', color: '#6b4450', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>{f.label}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#2B0A12' }}>{f.val}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: '#6b4450', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Update Status</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                    <button
                      key={s}
                      className="action-btn"
                      style={{
                        background: selectedOrder.status === s ? '#2B0A12' : 'rgba(43,10,18,0.07)',
                        color: selectedOrder.status === s ? '#fff' : '#2B0A12'
                      }}
                      onClick={() => updateStatus(selectedOrder.id, s)}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
