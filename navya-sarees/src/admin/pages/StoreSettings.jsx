import { useState } from 'react'
import '../AdminApp.css'
import './InventoryManager.css'
import './StoreSettings.css'

export default function StoreSettings() {
  const [settings, setSettings] = useState({
    storeName: 'Navya Sarees',
    tagline: 'Weaving Heritage, Crafting Elegance',
    email: 'contact@navyasarees.com',
    phone: '+91 98765 43210',
    address: '142, Silk Market Road, Kanchipuram, Tamil Nadu – 631501',
    gst: '33ABCDE1234F1Z5',
    currency: 'INR',
    freeShippingAbove: 500,
    returnWindow: 7,
    whatsapp: '+91 98765 43210',
    instagram: '@navyasarees',
    facebook: 'navyasarees',
    lowStockAlert: 10,
    emailNotifications: true,
    whatsappNotifications: false,
    autoConfirmOrders: false,
    razorpayKey: 'rzp_test_123abc',
    stripeKey: 'pk_test_456def',
    delhiveryApi: 'delhi_api_987xyz',
    bluedartApi: 'blue_api_654uvw'
  })
  const [saved, setSaved] = useState(false)

  const update = (key, val) => setSettings(p => ({ ...p, [key]: val }))
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  return (
    <div className="store-settings">
      <div className="admin-page-header">
        <h1>Store Settings</h1>
        <p>Manage your store configuration, shipping rules, and notification preferences.</p>
      </div>

      <div className="settings-grid">
        {/* Store Info */}
        <div className="admin-card">
          <h2 className="settings-section-title">Store Information</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label">Store Name</label>
              <input className="form-input" value={settings.storeName} onChange={e => update('storeName', e.target.value)} />
            </div>
            <div className="form-group full-width">
              <label className="form-label">Tagline / Slogan</label>
              <input className="form-input" value={settings.tagline} onChange={e => update('tagline', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Email</label>
              <input className="form-input" type="email" value={settings.email} onChange={e => update('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input className="form-input" value={settings.phone} onChange={e => update('phone', e.target.value)} />
            </div>
            <div className="form-group full-width">
              <label className="form-label">Business Address</label>
              <input className="form-input" value={settings.address} onChange={e => update('address', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">GST Number</label>
              <input className="form-input" value={settings.gst} onChange={e => update('gst', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Currency</label>
              <select className="form-input" value={settings.currency} onChange={e => update('currency', e.target.value)}>
                <option>INR</option>
                <option>USD</option>
              </select>
            </div>
          </div>
        </div>

        {/* Shipping & Orders */}
        <div className="admin-card">
          <h2 className="settings-section-title">Shipping & Order Rules</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Free Shipping Above (₹)</label>
              <input className="form-input" type="number" value={settings.freeShippingAbove} onChange={e => update('freeShippingAbove', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Return Window (Days)</label>
              <input className="form-input" type="number" value={settings.returnWindow} onChange={e => update('returnWindow', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Low Stock Alert Threshold</label>
              <input className="form-input" type="number" value={settings.lowStockAlert} onChange={e => update('lowStockAlert', e.target.value)} />
            </div>
          </div>

          <div className="settings-toggles">
            <div className="toggle-row">
              <div>
                <div className="toggle-label">Auto-Confirm Orders</div>
                <div className="toggle-desc">Automatically confirm new orders without manual review</div>
              </div>
              <button
                className={`toggle-btn ${settings.autoConfirmOrders ? 'on' : ''}`}
                onClick={() => update('autoConfirmOrders', !settings.autoConfirmOrders)}
              >
                <div className="toggle-knob"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="admin-card">
          <h2 className="settings-section-title">Social Media</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">WhatsApp Number</label>
              <input className="form-input" value={settings.whatsapp} onChange={e => update('whatsapp', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Instagram Handle</label>
              <input className="form-input" value={settings.instagram} onChange={e => update('instagram', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Facebook Page</label>
              <input className="form-input" value={settings.facebook} onChange={e => update('facebook', e.target.value)} />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="admin-card">
          <h2 className="settings-section-title">Notifications</h2>
          <div className="settings-toggles">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive new order alerts via email' },
              { key: 'whatsappNotifications', label: 'WhatsApp Notifications', desc: 'Get order alerts on WhatsApp' },
            ].map(t => (
              <div key={t.key} className="toggle-row">
                <div>
                  <div className="toggle-label">{t.label}</div>
                  <div className="toggle-desc">{t.desc}</div>
                </div>
                <button
                  className={`toggle-btn ${settings[t.key] ? 'on' : ''}`}
                  onClick={() => update(t.key, !settings[t.key])}
                >
                  <div className="toggle-knob"></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Third Party Integrations */}
        <div className="admin-card">
          <h2 className="settings-section-title">Third-Party Integrations</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <h3 style={{ fontSize: '0.9rem', color: '#2B0A12', margin: '0.5rem 0' }}>Payment Gateways</h3>
              <p style={{ fontSize: '0.75rem', color: '#6b4450', marginBottom: '0.5rem' }}>Configure API keys to securely process customer payments.</p>
            </div>
            <div className="form-group">
              <label className="form-label">Razorpay API Key</label>
              <input className="form-input" type="password" value={settings.razorpayKey} onChange={e => update('razorpayKey', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Stripe Publishable Key</label>
              <input className="form-input" type="password" value={settings.stripeKey} onChange={e => update('stripeKey', e.target.value)} />
            </div>

            <div className="form-group full-width" style={{ marginTop: '1rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: '#2B0A12', margin: '0.5rem 0' }}>Delivery Partners</h3>
              <p style={{ fontSize: '0.75rem', color: '#6b4450', marginBottom: '0.5rem' }}>Connect courier services for automatic shipping rates and tracking.</p>
            </div>
            <div className="form-group">
              <label className="form-label">Delhivery API Token</label>
              <input className="form-input" type="password" value={settings.delhiveryApi} onChange={e => update('delhiveryApi', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">BlueDart License Key</label>
              <input className="form-input" type="password" value={settings.bluedartApi} onChange={e => update('bluedartApi', e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', gap: '1rem', alignItems: 'center' }}>
        {saved && <span style={{ color: '#0B6E63', fontSize: '0.875rem', fontWeight: 600 }}>✓ Settings saved successfully!</span>}
        <button className="action-btn primary-sm" style={{ padding: '10px 28px', fontSize: '0.875rem' }} onClick={save}>
          Save Changes
        </button>
      </div>
    </div>
  )
}
