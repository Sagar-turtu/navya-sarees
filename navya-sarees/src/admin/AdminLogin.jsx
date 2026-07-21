import { useState } from 'react'
import './AdminLogin.css'

export default function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate a brief auth delay for UX
    setTimeout(() => {
      if (username.toLowerCase() === 'admin' && password === 'admin123') {
        onLogin()
      } else {
        setError('Invalid username or password. Please try again.')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="admin-login-page">
      {/* Background pattern */}
      <div className="login-bg-pattern"></div>

      <div className="login-container">
        {/* Left branding panel */}
        <div className="login-brand">
          <div className="brand-logo-mark">N</div>
          <h1 className="brand-name">Navya Sarees</h1>
          <p className="brand-tagline">Weaving Heritage, Crafting Elegance</p>
          <div className="brand-divider"></div>
          <p className="brand-caption">Admin Control Panel — Manage your store, orders, inventory, and campaigns from one place.</p>

          <div className="brand-features">
            {[
              { icon: '📦', label: 'Inventory Management' },
              { icon: '📊', label: 'Sales & Analytics' },
              { icon: '🛒', label: 'Order Tracking' },
              { icon: '📣', label: 'Ad Campaign Control' },
            ].map(f => (
              <div key={f.label} className="brand-feature">
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right login form */}
        <div className="login-form-panel">
          <div className="login-form-box">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Sign in to access your admin panel</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-field">
                <label htmlFor="admin-username">Username</label>
                <div className="input-wrapper">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  <input
                    id="admin-username"
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="admin-password">Password</label>
                <div className="input-wrapper">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input
                    id="admin-password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="login-error">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? (
                  <span className="login-spinner"></span>
                ) : (
                  <>
                    Sign In
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="login-hint">
              <span>Demo credentials:</span>
              <code>admin</code> / <code>admin123</code>
            </div>

            <a href="/" className="login-back-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to Store
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
