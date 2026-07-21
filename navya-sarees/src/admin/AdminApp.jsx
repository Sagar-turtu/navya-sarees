import { useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminLogin from './AdminLogin'
import Dashboard from './pages/Dashboard'
import InventoryManager from './pages/InventoryManager'
import OrderManager from './pages/OrderManager'
import AdCampaigns from './pages/AdCampaigns'
import SalesAnalytics from './pages/SalesAnalytics'
import CustomerManager from './pages/CustomerManager'
import StoreSettings from './pages/StoreSettings'
import CouponsManager from './pages/CouponsManager'
import './AdminApp.css'

export default function AdminApp({ onExitAdmin }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false)

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />
  }

  const pages = {
    dashboard: <Dashboard />,
    inventory: <InventoryManager />,
    orders: <OrderManager />,
    campaigns: <AdCampaigns />,
    analytics: <SalesAnalytics />,
    customers: <CustomerManager />,
    settings: <StoreSettings />,
    coupons: <CouponsManager />,
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setActivePage('dashboard')
  }

  return (
    <div className={`admin-app ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <AdminSidebar
        activePage={activePage}
        onNavigate={setActivePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onExitAdmin={onExitAdmin}
        onLogout={handleLogout}
      />
      <main className="admin-main" onClick={() => { if (typeof window !== 'undefined' && window.innerWidth <= 768 && !sidebarCollapsed) setSidebarCollapsed(true) }}>
        <div className="admin-topbar">
          <div className="topbar-breadcrumb">
            <button className="mobile-menu-btn" onClick={(e) => { e.stopPropagation(); setSidebarCollapsed(!sidebarCollapsed); }} aria-label="Toggle Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <span className="topbar-page-name">{activePage.charAt(0).toUpperCase() + activePage.slice(1).replace('_', ' ')}</span>
          </div>
          <div className="topbar-right">
            <div className="topbar-admin-info">
              <div className="topbar-avatar">A</div>
              <span className="topbar-admin-name">Admin</span>
            </div>
            <button className="topbar-logout" onClick={handleLogout} title="Logout">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
        <div className="admin-content">
          {pages[activePage]}
        </div>
      </main>
    </div>
  )
}
