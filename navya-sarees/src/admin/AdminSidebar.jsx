import { useState, useEffect } from 'react'
import './AdminSidebar.css'

const getNavConfig = (orderStats, inventoryStats, campaignStats, couponStats, customerStats) => [
  { id: 'dashboard', label: 'Dashboard', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  )},
  { id: 'orders', label: 'Orders', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ), badge: orderStats.pending > 0 ? orderStats.pending.toString() : null,
    subItems: [
      { id: 'orders-pending', label: 'Pending', count: orderStats.pending },
      { id: 'orders-completed', label: 'Completed', count: orderStats.completed },
      { id: 'orders-cancelled', label: 'Cancelled', count: orderStats.cancelled }
    ]
  },
  { id: 'inventory', label: 'Inventory', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
    subItems: [
      { id: 'inv-instock', label: 'In Stock', count: inventoryStats.inStock },
      { id: 'inv-low', label: 'Low Stock', count: inventoryStats.lowStock },
      { id: 'inv-out', label: 'Out of Stock', count: inventoryStats.outOfStock }
    ]
  },
  { id: 'analytics', label: 'Sales & Analytics', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  )},
  { id: 'campaigns', label: 'Ad Campaigns', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
  ),
    subItems: [
      { id: 'camp-active', label: 'Active', count: campaignStats.active },
      { id: 'camp-scheduled', label: 'Scheduled', count: campaignStats.scheduled },
      { id: 'camp-paused', label: 'Paused', count: campaignStats.paused },
      { id: 'camp-completed', label: 'Completed', count: campaignStats.completed }
    ]
  },
  { id: 'coupons', label: 'Coupons', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
      <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </svg>
  ),
    subItems: [
      { id: 'coup-active', label: 'Active', count: couponStats.active },
      { id: 'coup-expired', label: 'Expired', count: couponStats.expired }
    ]
  },
  { id: 'customers', label: 'Customers', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
    subItems: [
      { id: 'cust-vip', label: 'VIP', count: customerStats.vip },
      { id: 'cust-active', label: 'Active', count: customerStats.active },
      { id: 'cust-inactive', label: 'Inactive', count: customerStats.inactive }
    ]
  },
  { id: 'settings', label: 'Store Settings', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
    </svg>
  )},
]

export default function AdminSidebar({ activePage, onNavigate, collapsed, onToggleCollapse, onExitAdmin }) {
  const [expanded, setExpanded] = useState({ orders: false, inventory: false, campaigns: false, coupons: false, customers: false });
  const [orderStats, setOrderStats] = useState({ pending: 0, completed: 0, cancelled: 0 });
  const [inventoryStats, setInventoryStats] = useState({ inStock: 0, lowStock: 0, outOfStock: 0 });
  const [campaignStats, setCampaignStats] = useState({ active: 0, scheduled: 0, paused: 0, completed: 0 });
  const [couponStats, setCouponStats] = useState({ active: 0, expired: 0 });
  const [customerStats, setCustomerStats] = useState({ vip: 0, active: 0, inactive: 0 });

  useEffect(() => {
    const savedOrders = localStorage.getItem('navya_orders');
    if (savedOrders) {
      try {
        const parsed = JSON.parse(savedOrders);
        setOrderStats({
          pending: parsed.filter(o => o.status === 'processing' || o.status === 'shipped').length,
          completed: parsed.filter(o => o.status === 'delivered').length,
          cancelled: parsed.filter(o => o.status === 'cancelled').length
        })
      } catch(e) {}
    } else {
      setOrderStats({ pending: 12, completed: 8, cancelled: 2 })
    }

    const savedInv = localStorage.getItem('navya_products');
    if (savedInv) {
      try {
        const parsed = JSON.parse(savedInv);
        setInventoryStats({
          inStock: parsed.filter(p => (p.status || 'in-stock') === 'in-stock').length,
          lowStock: parsed.filter(p => p.status === 'low-stock').length,
          outOfStock: parsed.filter(p => p.status === 'out-of-stock').length
        })
      } catch(e) {}
    } else {
      setInventoryStats({ inStock: 4, lowStock: 2, outOfStock: 2 })
    }

    const savedCampaigns = localStorage.getItem('navya_campaigns');
    if (savedCampaigns) {
      try {
        const parsed = JSON.parse(savedCampaigns);
        setCampaignStats({
          active: parsed.filter(c => c.status === 'active').length,
          scheduled: parsed.filter(c => c.status === 'scheduled').length,
          paused: parsed.filter(c => c.status === 'paused').length,
          completed: parsed.filter(c => c.status === 'completed').length,
        })
      } catch(e) {}
    } else {
      setCampaignStats({ active: 2, scheduled: 1, paused: 0, completed: 2 })
    }

    // Since coupons aren't fully integrated into localStorage yet, we'll use defaults that match initialCoupons
    setCouponStats({ active: 2, expired: 1 })

    // Customers aren't currently in localStorage either, using default array counts
    setCustomerStats({ vip: 2, active: 5, inactive: 1 })
  }, []);

  const toggleExpand = (id, e) => {
    e.stopPropagation();
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
    <style>{`
      .nav-subitem:hover {
        background: rgba(200, 30, 92, 0.08) !important;
        color: #C81E5C !important;
      }
      .nav-subitem {
        transition: all 0.2s;
      }
    `}</style>
    <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        {!collapsed ? (
          <>
            <div className="logo-mark">N</div>
            <div className="logo-text">
              <span className="logo-main">Navya</span>
              <span className="logo-sub">Admin Panel</span>
            </div>
          </>
        ) : (
          <div className="logo-mark">N</div>
        )}
        <button className="collapse-btn" onClick={onToggleCollapse}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {collapsed ? <polyline points="9 18 15 12 9 6"/> : <polyline points="15 18 9 12 15 6"/>}
          </svg>
        </button>
      </div>

      <nav className="sidebar-nav">
        {getNavConfig(orderStats, inventoryStats, campaignStats, couponStats, customerStats).map(item => (
          <div key={item.id}>
            <button
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={(e) => {
                if (item.subItems) {
                  toggleExpand(item.id, e);
                }
                onNavigate(item.id)
              }}
              title={collapsed ? item.label : ''}
            >
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="nav-label" style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                  {item.subItems && (
                    <span className="nav-chevron" style={{ transform: expanded[item.id] ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', display: 'flex' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </span>
                  )}
                </>
              )}
            </button>
            {!collapsed && item.subItems && expanded[item.id] && (
              <div className="nav-subitems" style={{ paddingLeft: '2.5rem', marginTop: '-0.25rem', marginBottom: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {item.subItems.map(sub => (
                  <button 
                    key={sub.id} 
                    className="nav-subitem" 
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', background: 'none', border: 'none', padding: '0.4rem 1rem 0.4rem 0.5rem', color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem', cursor: 'pointer', borderRadius: '4px' }} 
                    onClick={() => onNavigate(item.id)}
                  >
                    <span>{sub.label}</span>
                    <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '2px 6px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 600 }}>{sub.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="exit-admin-btn" onClick={onExitAdmin} title={collapsed ? 'Exit Admin' : ''}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          {!collapsed && <span>Exit to Store</span>}
        </button>
      </div>
    </aside>
    </>
  )
}
