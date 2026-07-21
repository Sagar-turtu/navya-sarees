import { useState, useEffect } from 'react'
import './ProfilePage.css'

const dummyUser = {
  name: "Priya Sharma",
  email: "priya.sharma@example.com",
  phone: "+91 98765 43210",
  memberSince: "March 2025",
  loyaltyPoints: 1250,
  tier: "Gold Tier"
}

const dummyOrders = [
  { id: "#NS-4821", date: "Jul 19, 2026", items: 1, total: 24999, status: "Delivered", image: "/assets/saree_green_kanjeevaram.png" },
  { id: "#NS-4755", date: "Jun 02, 2026", items: 2, total: 37998, status: "Delivered", image: "/assets/saree_red_banarasi.png" },
  { id: "#NS-4610", date: "Apr 15, 2026", items: 1, total: 8999, status: "Returned", image: "/assets/saree_yellow_paithani.png" }
]

const dummyAddresses = [
  { id: 1, type: "Home", name: "Priya Sharma", address: "A-402, Royal Residency, Andheri West", city: "Mumbai", state: "Maharashtra", pin: "400053", isDefault: true },
  { id: 2, type: "Work", name: "Priya Sharma", address: "WeWork Enam Sambhav, C-20, G Block, BKC", city: "Mumbai", state: "Maharashtra", pin: "400051", isDefault: false }
]

export default function ProfilePage({ onLogout, wishlistItems = [], userOrders = [], onOpenWishlist }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [trackingOrder, setTrackingOrder] = useState(null)

  useEffect(() => {
    if (trackingOrder) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    }
  }, [trackingOrder]);

  const allOrders = [...userOrders, ...dummyOrders];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="profile-overview animate-fade-in">
            <div className="overview-cards">
              <div className="profile-card loyalty-card">
                <h3>{dummyUser.tier}</h3>
                <div className="points-display">
                  <span className="points-val">{dummyUser.loyaltyPoints}</span>
                  <span className="points-label">Navya Points</span>
                </div>
                <p>You are 750 points away from Platinum Tier</p>
                <div className="loyalty-progress-bar">
                  <div className="loyalty-progress-fill" style={{ width: '62%' }}></div>
                </div>
              </div>

              <div className="profile-card stat-card">
                <div className="stat-icon">🛍️</div>
                <div className="stat-info">
                  <span className="stat-num">{allOrders.length}</span>
                  <span className="stat-text">Total Orders</span>
                </div>
              </div>

              <div 
                className="profile-card stat-card interactive-stat"
                onClick={onOpenWishlist}
              >
                <div className="stat-icon">❤️</div>
                <div className="stat-info">
                  <span className="stat-num">{wishlistItems.length}</span>
                  <span className="stat-text">Wishlist Items</span>
                </div>
              </div>
            </div>

            <div className="recent-activity-section">
              <div className="section-header-row">
                <h3>Recent Orders</h3>
                <button className="text-btn" onClick={() => setActiveTab('orders')}>View All</button>
              </div>
              <div className="recent-orders-list">
                {allOrders.slice(0, 2).map(order => (
                  <div key={order.id} className="mini-order-card">
                    <img src={order.image} alt="Order item" className="mini-order-img" />
                    <div className="mini-order-details">
                      <h4>Order {order.id}</h4>
                      <p>Placed on {order.date}</p>
                      <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span>
                    </div>
                    <div className="mini-order-price">₹{order.total.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'orders':
        return (
          <div className="profile-orders animate-fade-in">
            <h3>Order History</h3>
            <div className="orders-list">
              {allOrders.map(order => (
                <div key={order.id} className="full-order-card">
                  <div className="order-header">
                    <div className="order-meta">
                      <span className="order-id">{order.id}</span>
                      <span className="order-date">{order.date}</span>
                    </div>
                    <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <div className="order-body">
                    <img src={order.image} alt="Product" className="order-item-img" />
                    <div className="order-item-info">
                      <h4>{order.items} Item{order.items > 1 ? 's' : ''}</h4>
                      <p>Total Amount: <strong>₹{order.total.toLocaleString()}</strong></p>
                    </div>
                    <div className="order-actions">
                      <button className="action-btn outline-btn" onClick={() => setTrackingOrder(order)}>Track Order</button>
                      <button className="action-btn outline-btn">View Invoice</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'addresses':
        return (
          <div className="profile-addresses animate-fade-in">
            <div className="section-header-row">
              <h3>Saved Addresses</h3>
              <button className="action-btn primary-btn">+ Add New</button>
            </div>
            <div className="addresses-grid">
              {dummyAddresses.map(addr => (
                <div key={addr.id} className={`address-card ${addr.isDefault ? 'default-addr' : ''}`}>
                  {addr.isDefault && <span className="default-badge">Default</span>}
                  <div className="addr-type">{addr.type}</div>
                  <h4 className="addr-name">{addr.name}</h4>
                  <p className="addr-text">{addr.address}</p>
                  <p className="addr-text">{addr.city}, {addr.state} {addr.pin}</p>
                  <div className="addr-actions">
                    <button className="text-btn">Edit</button>
                    {!addr.isDefault && <button className="text-btn delete">Remove</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="profile-settings animate-fade-in">
            <h3>Personal Information</h3>
            <div className="settings-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" defaultValue={dummyUser.name} className="form-input" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" defaultValue={dummyUser.email} className="form-input" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" defaultValue={dummyUser.phone} className="form-input" />
              </div>
              <button className="action-btn primary-btn mt-4">Save Changes</button>
            </div>

            <h3 className="mt-8">Password & Security</h3>
            <div className="settings-form">
              <button className="action-btn outline-btn">Change Password</button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="profile-page-wrapper">
      <div className="profile-header-banner">
        <div className="container">
          <div className="profile-user-info">
            <div className="profile-avatar">{dummyUser.name.charAt(0)}</div>
            <div className="profile-user-details">
              <h1>{dummyUser.name}</h1>
              <p>{dummyUser.email} • Member since {dummyUser.memberSince}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="profile-layout">
          {/* Sidebar Nav */}
          <aside className="profile-sidebar">
            <nav className="profile-nav">
              <button className={`profile-nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                Overview
              </button>
              <button className={`profile-nav-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                My Orders
              </button>
              <button className={`profile-nav-btn ${activeTab === 'addresses' ? 'active' : ''}`} onClick={() => setActiveTab('addresses')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Addresses
              </button>
              <button className={`profile-nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                Settings
              </button>
            </nav>
            <div className="profile-nav-footer">
              <button className="logout-btn" onClick={onLogout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Log Out
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="profile-content-area">
            {renderContent()}
          </main>
        </div>
      </div>

      {trackingOrder && (
        <div className="tracking-modal-overlay" onClick={() => setTrackingOrder(null)}>
          <div className="tracking-modal" onClick={e => e.stopPropagation()}>
            <div className="tracking-header">
              <h3>Track Order {trackingOrder.id}</h3>
              <button className="close-btn" onClick={() => setTrackingOrder(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div className="tracking-status-info">
              <span className={`status-badge status-${trackingOrder.status.toLowerCase()}`}>{trackingOrder.status}</span>
              <p>Expected Delivery: {trackingOrder.status === 'Delivered' ? 'Already Delivered' : 'In 3-5 days'}</p>
            </div>

            <div className="tracking-stepper">
              <div className={`track-step completed`}>
                <div className="track-icon">✓</div>
                <div className="track-text">
                  <h4>Order Placed</h4>
                  <p>{trackingOrder.date}</p>
                </div>
              </div>
              <div className={`track-step ${trackingOrder.status !== 'Returned' ? 'completed' : ''}`}>
                <div className="track-line"></div>
                <div className="track-icon">{trackingOrder.status !== 'Returned' ? '✓' : '•'}</div>
                <div className="track-text">
                  <h4>Processing</h4>
                  <p>Order is being prepared</p>
                </div>
              </div>
              <div className={`track-step ${['Shipped', 'Out for Delivery', 'Delivered'].includes(trackingOrder.status) ? 'completed' : ''}`}>
                <div className="track-line"></div>
                <div className="track-icon">{['Shipped', 'Out for Delivery', 'Delivered'].includes(trackingOrder.status) ? '✓' : '•'}</div>
                <div className="track-text">
                  <h4>Shipped</h4>
                  <p>Handed over to courier</p>
                </div>
              </div>
              <div className={`track-step ${trackingOrder.status === 'Delivered' ? 'completed' : ''}`}>
                <div className="track-line"></div>
                <div className="track-icon">{trackingOrder.status === 'Delivered' ? '✓' : '•'}</div>
                <div className="track-text">
                  <h4>Delivered</h4>
                  <p>Package arrived</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}
