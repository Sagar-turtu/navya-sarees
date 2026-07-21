import { useState, useEffect } from 'react'
import '../AdminApp.css'
import './InventoryManager.css'
import './AdCampaigns.css'

const initialCampaigns = [
  { id: 1, name: 'Festive Collection Sale', type: 'Banner Ad', position: 'Homepage Promo Banner', discount: '40% OFF', start: '2026-07-01', end: '2026-07-31', budget: 12000, spent: 8420, impressions: 48200, clicks: 1840, ctr: '3.8%', status: 'active' },
  { id: 2, name: 'Kanjeevaram Feature', type: 'Product Spotlight', position: 'Trending Section', discount: '15% OFF', start: '2026-07-10', end: '2026-07-25', budget: 5000, spent: 3100, impressions: 22000, clicks: 980, ctr: '4.5%', status: 'active' },
  { id: 3, name: 'Bridal Season Push', type: 'Email Campaign', position: 'Newsletter', discount: '25% OFF', start: '2026-06-01', end: '2026-06-30', budget: 8000, spent: 8000, impressions: 12500, clicks: 620, ctr: '4.96%', status: 'completed' },
  { id: 4, name: 'New Arrivals Launch', type: 'Banner Ad', position: 'Homepage Promo Banner', discount: 'FREE Shipping', start: '2026-08-01', end: '2026-08-15', budget: 6000, spent: 0, impressions: 0, clicks: 0, ctr: '0%', status: 'scheduled' },
  { id: 5, name: 'Cotton Sale Weekend', type: 'Flash Sale', position: 'Homepage Promo Banner', discount: '35% OFF', start: '2026-07-18', end: '2026-07-20', budget: 3000, spent: 3000, impressions: 9800, clicks: 310, ctr: '3.16%', status: 'completed' },
]

export default function AdCampaigns() {
  const [campaigns, setCampaigns] = useState(() => {
    const saved = localStorage.getItem('navya_campaigns')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error(e)
      }
    }
    return initialCampaigns
  })

  useEffect(() => {
    localStorage.setItem('navya_campaigns', JSON.stringify(campaigns))
  }, [campaigns])
  const [showModal, setShowModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState('all')
  const [newCampaign, setNewCampaign] = useState({
    name: '', type: 'Banner Ad', position: 'Homepage Promo Banner',
    discount: '', start: '', end: '', budget: ''
  })
  const [editingCampaign, setEditingCampaign] = useState(null)

  const filtered = campaigns.filter(c => filterStatus === 'all' || c.status === filterStatus)

  const addCampaign = () => {
    const campaign = {
      ...newCampaign,
      id: campaigns.length + 1,
      budget: parseInt(newCampaign.budget) || 0,
      spent: 0, impressions: 0, clicks: 0, ctr: '0%', status: 'active'
    }
    setCampaigns(prev => [...prev, campaign])
    setShowModal(false)
    setNewCampaign({ name: '', type: 'Banner Ad', position: 'Homepage Promo Banner', discount: '', start: '', end: '', budget: '' })
  }

  const toggleStatus = (id) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id !== id) return c
      const next = c.status === 'active' ? 'paused' : c.status === 'paused' ? 'active' : c.status
      return { ...c, status: next }
    }))
  }

  const handleEditClick = (c) => {
    setEditingCampaign(c)
  }

  const saveEdit = () => {
    setCampaigns(prev => prev.map(c => c.id === editingCampaign.id ? editingCampaign : c))
    setEditingCampaign(null)
  }

  return (
    <div className="ad-campaigns">
      <div className="admin-page-header">
        <h1>Ad Campaigns</h1>
        <p>Create and manage promotional banners, discount campaigns, and product spotlights.</p>
      </div>

      {/* Summary */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon rani">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{campaigns.filter(c => c.status === 'active').length}</div>
            <div className="stat-label">Active Campaigns</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon gold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{campaigns.reduce((s, c) => s + c.impressions, 0).toLocaleString()}</div>
            <div className="stat-label">Total Impressions</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{campaigns.reduce((s, c) => s + c.clicks, 0).toLocaleString()}</div>
            <div className="stat-label">Total Clicks</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon aubergine">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">₹{campaigns.reduce((s, c) => s + c.spent, 0).toLocaleString()}</div>
            <div className="stat-label">Total Ad Spend</div>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1rem' }}>All Campaigns</h2>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <select className="admin-filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="paused">Paused</option>
            </select>
            <button className="action-btn primary-sm" onClick={() => setShowModal(true)}>+ New Campaign</button>
          </div>
        </div>

        <div className="campaign-cards">
          {filtered.map(c => (
            <div key={c.id} className="campaign-card">
              <div className="campaign-card-top">
                <div>
                  <div className="campaign-name">{c.name}</div>
                  <div className="campaign-meta">{c.type} · {c.position}</div>
                </div>
                <span className={`status-badge ${c.status}`}>{c.status}</span>
              </div>

              <div className="campaign-offer-tag">{c.discount}</div>

              <div className="campaign-dates">
                📅 {c.start} → {c.end}
              </div>

              <div className="campaign-metrics">
                <div className="metric">
                  <span className="metric-val">{c.impressions.toLocaleString()}</span>
                  <span className="metric-label">Impressions</span>
                </div>
                <div className="metric">
                  <span className="metric-val">{c.clicks.toLocaleString()}</span>
                  <span className="metric-label">Clicks</span>
                </div>
                <div className="metric">
                  <span className="metric-val">{c.ctr}</span>
                  <span className="metric-label">CTR</span>
                </div>
                <div className="metric">
                  <span className="metric-val">₹{c.spent.toLocaleString()} / ₹{c.budget.toLocaleString()}</span>
                  <span className="metric-label">Budget Used</span>
                </div>
              </div>

              <div className="campaign-budget-bar">
                <div className="campaign-budget-fill" style={{ width: `${Math.min(100, c.budget > 0 ? (c.spent / c.budget) * 100 : 0)}%` }}></div>
              </div>

              <div className="campaign-actions">
                {(c.status === 'active' || c.status === 'paused') && (
                  <button className="action-btn edit" onClick={() => toggleStatus(c.id)}>
                    {c.status === 'active' ? '⏸ Pause' : '▶ Resume'}
                  </button>
                )}
                <button className="action-btn edit" onClick={() => handleEditClick(c)}>Edit</button>
                <button className="action-btn delete" onClick={() => setCampaigns(prev => prev.filter(x => x.id !== c.id))}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Campaign Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Campaign</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full-width">
                  <label className="form-label">Campaign Name</label>
                  <input className="form-input" placeholder="e.g. Summer Silk Sale" value={newCampaign.name} onChange={e => setNewCampaign(p => ({...p, name: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Campaign Type</label>
                  <select className="form-input" value={newCampaign.type} onChange={e => setNewCampaign(p => ({...p, type: e.target.value}))}>
                    <option>Banner Ad</option>
                    <option>Product Spotlight</option>
                    <option>Flash Sale</option>
                    <option>Email Campaign</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Display Position</label>
                  <select className="form-input" value={newCampaign.position} onChange={e => setNewCampaign(p => ({...p, position: e.target.value}))}>
                    <option>Homepage Promo Banner</option>
                    <option>Trending Section</option>
                    <option>New Arrivals</option>
                    <option>Newsletter</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Offer / Discount Text</label>
                  <input className="form-input" placeholder="e.g. 30% OFF" value={newCampaign.discount} onChange={e => setNewCampaign(p => ({...p, discount: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Budget (₹)</label>
                  <input className="form-input" type="number" placeholder="5000" value={newCampaign.budget} onChange={e => setNewCampaign(p => ({...p, budget: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input className="form-input" type="date" value={newCampaign.start} onChange={e => setNewCampaign(p => ({...p, start: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input className="form-input" type="date" value={newCampaign.end} onChange={e => setNewCampaign(p => ({...p, end: e.target.value}))} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn view" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="action-btn primary-sm" onClick={addCampaign}>Launch Campaign</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Campaign Modal */}
      {editingCampaign && (
        <div className="modal-overlay" onClick={() => setEditingCampaign(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Campaign</h2>
              <button className="modal-close" onClick={() => setEditingCampaign(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full-width">
                  <label className="form-label">Campaign Name</label>
                  <input className="form-input" value={editingCampaign.name} onChange={e => setEditingCampaign(p => ({...p, name: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Campaign Type</label>
                  <select className="form-input" value={editingCampaign.type} onChange={e => setEditingCampaign(p => ({...p, type: e.target.value}))}>
                    <option>Banner Ad</option>
                    <option>Product Spotlight</option>
                    <option>Flash Sale</option>
                    <option>Email Campaign</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Display Position</label>
                  <select className="form-input" value={editingCampaign.position} onChange={e => setEditingCampaign(p => ({...p, position: e.target.value}))}>
                    <option>Homepage Promo Banner</option>
                    <option>Trending Section</option>
                    <option>New Arrivals</option>
                    <option>Newsletter</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Offer / Discount Text</label>
                  <input className="form-input" value={editingCampaign.discount} onChange={e => setEditingCampaign(p => ({...p, discount: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Budget (₹)</label>
                  <input className="form-input" type="number" value={editingCampaign.budget} onChange={e => setEditingCampaign(p => ({...p, budget: parseInt(e.target.value) || 0}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Date</label>
                  <input className="form-input" type="date" value={editingCampaign.start} onChange={e => setEditingCampaign(p => ({...p, start: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date</label>
                  <input className="form-input" type="date" value={editingCampaign.end} onChange={e => setEditingCampaign(p => ({...p, end: e.target.value}))} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn view" onClick={() => setEditingCampaign(null)}>Cancel</button>
              <button className="action-btn primary-sm" onClick={saveEdit}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
