import { useState } from 'react'
import '../AdminApp.css'

const initialCoupons = [
  { id: 1, code: 'FESTIVE50', type: 'percentage', value: 15, maxDiscount: 1500, minOrder: 3000, status: 'active', usage: 45 },
  { id: 2, code: 'FLAT500', type: 'amount', value: 500, maxDiscount: 500, minOrder: 2000, status: 'active', usage: 12 },
  { id: 3, code: 'NEWUSER20', type: 'percentage', value: 20, maxDiscount: 1000, minOrder: 1500, status: 'expired', usage: 120 }
]

export default function CouponsManager() {
  const [coupons, setCoupons] = useState(initialCoupons)
  const [showModal, setShowModal] = useState(false)
  const [newCoupon, setNewCoupon] = useState({
    code: '', type: 'percentage', value: '', maxDiscount: '', minOrder: ''
  })

  const addCoupon = () => {
    setCoupons([...coupons, {
      ...newCoupon,
      id: Date.now(),
      value: parseInt(newCoupon.value) || 0,
      maxDiscount: parseInt(newCoupon.maxDiscount) || 0,
      minOrder: parseInt(newCoupon.minOrder) || 0,
      status: 'active',
      usage: 0
    }])
    setShowModal(false)
    setNewCoupon({ code: '', type: 'percentage', value: '', maxDiscount: '', minOrder: '' })
  }

  const toggleStatus = (id) => {
    setCoupons(coupons.map(c => {
      if (c.id === id) {
        return { ...c, status: c.status === 'active' ? 'expired' : 'active' }
      }
      return c
    }))
  }

  return (
    <div className="coupons-manager">
      <div className="admin-page-header">
        <h1>Coupons & Discounts</h1>
        <p>Manage promo codes, discount percentages, and flat rate offers for your store.</p>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem' }}>All Coupons</h2>
          <button className="action-btn primary-sm" onClick={() => setShowModal(true)}>+ New Coupon</button>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Type</th>
                <th>Discount Value</th>
                <th>Conditions</th>
                <th>Usage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map(c => (
                <tr key={c.id}>
                  <td>
                    <code style={{ fontSize: '0.875rem', color: '#C81E5C', background: 'rgba(200,30,92,0.1)', padding: '4px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      {c.code}
                    </code>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{c.type}</td>
                  <td style={{ fontWeight: 600 }}>
                    {c.type === 'percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`}
                  </td>
                  <td style={{ fontSize: '0.8rem', color: '#6b4450' }}>
                    <div>Min Order: ₹{c.minOrder}</div>
                    {c.type === 'percentage' && <div>Max Discount: ₹{c.maxDiscount}</div>}
                  </td>
                  <td>{c.usage} times</td>
                  <td><span className={`status-badge ${c.status === 'active' ? 'in-stock' : 'out-of-stock'}`}>{c.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="action-btn edit" onClick={() => toggleStatus(c.id)}>
                        {c.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="action-btn delete" onClick={() => setCoupons(coupons.filter(x => x.id !== c.id))}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Coupon Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Coupon</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full-width">
                  <label className="form-label">Coupon Code</label>
                  <input className="form-input" style={{ textTransform: 'uppercase' }} placeholder="e.g. SUMMER30" value={newCoupon.code} onChange={e => setNewCoupon(p => ({...p, code: e.target.value.toUpperCase()}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Discount Type</label>
                  <select className="form-input" value={newCoupon.type} onChange={e => setNewCoupon(p => ({...p, type: e.target.value}))}>
                    <option value="percentage">Percentage (%)</option>
                    <option value="amount">Flat Amount (₹)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Discount Value {newCoupon.type === 'percentage' ? '(%)' : '(₹)'}</label>
                  <input className="form-input" type="number" placeholder="e.g. 15" value={newCoupon.value} onChange={e => setNewCoupon(p => ({...p, value: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Min Order Amount (₹)</label>
                  <input className="form-input" type="number" placeholder="e.g. 2000" value={newCoupon.minOrder} onChange={e => setNewCoupon(p => ({...p, minOrder: e.target.value}))} />
                </div>
                {newCoupon.type === 'percentage' && (
                  <div className="form-group">
                    <label className="form-label">Max Discount Cap (₹)</label>
                    <input className="form-input" type="number" placeholder="e.g. 1000" value={newCoupon.maxDiscount} onChange={e => setNewCoupon(p => ({...p, maxDiscount: e.target.value}))} />
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn view" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="action-btn primary-sm" onClick={addCoupon}>Create Coupon</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
