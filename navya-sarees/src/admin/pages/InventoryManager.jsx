import { useState, useEffect } from 'react'
import * as XLSX from 'xlsx'
import '../AdminApp.css'
import './InventoryManager.css'

const initialInventory = [
  { id: 1, name: 'Banarasi Silk Saree', sku: 'NS-10001', category: 'Saree', fabric: 'Silk Blend', color: 'Red', price: 15999, stock: 24, threshold: 10, status: 'in-stock', image: '/assets/saree_red_banarasi.png' },
  { id: 2, name: 'Kanjeevaram Silk Saree', sku: 'NS-10002', category: 'Saree', fabric: 'Silk Blend', color: 'Green', price: 24999, stock: 12, threshold: 10, status: 'in-stock', image: '/assets/saree_green_kanjeevaram.png' },
  { id: 3, name: 'Paithani Cotton Saree', sku: 'NS-10003', category: 'Saree', fabric: 'Cotton', color: 'Yellow', price: 8999, stock: 36, threshold: 10, status: 'in-stock', image: '/assets/saree_yellow_paithani.png' },
  { id: 4, name: 'Chiffon Party Wear Saree', sku: 'NS-10004', category: 'Ready to Wear', fabric: 'Chiffon', color: 'Blue', price: 6999, stock: 0, threshold: 5, status: 'out-of-stock', image: '/assets/saree_blue_chiffon.png' },
  { id: 5, name: 'Handloom Cotton Saree', sku: 'NS-10005', category: 'Saree', fabric: 'Cotton', color: 'Orange', price: 4999, stock: 8, threshold: 10, status: 'low-stock', image: '/assets/saree_red_banarasi.png' },
  { id: 6, name: 'Tissue Silk Bridal Saree', sku: 'NS-10006', category: 'Saree', fabric: 'Tissue Silk', color: 'Pink', price: 34999, stock: 3, threshold: 5, status: 'low-stock', image: '/assets/saree_red_banarasi.png' },
  { id: 7, name: 'Georgette Printed Saree', sku: 'NS-10007', category: 'Ready to Wear', fabric: 'Chiffon', color: 'Purple', price: 3999, stock: 44, threshold: 10, status: 'in-stock', image: '/assets/saree_blue_chiffon.png' },
  { id: 8, name: 'Banarasi Handloom Saree', sku: 'NS-10008', category: 'Saree', fabric: 'Silk Blend', color: 'Black', price: 12999, stock: 0, threshold: 5, status: 'out-of-stock', image: '/assets/saree_black_bandhani.png' },
]

export default function InventoryManager() {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('navya_products')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error(e)
      }
    }
    return initialInventory
  })
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterFabric, setFilterFabric] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editStock, setEditStock] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newProduct, setNewProduct] = useState({ name: '', sku: '', category: 'Saree', fabric: 'Silk Blend', color: '', price: '', stock: '', threshold: 10, image: '' })
  
  // New State Variables
  const [showBulkModal, setShowBulkModal] = useState(false)
  const [bulkFile, setBulkFile] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [activeTab, setActiveTab] = useState('inventory')

  useEffect(() => {
    localStorage.setItem('navya_products', JSON.stringify(inventory))
  }, [inventory])

  // Out of stock alert on mount
  useEffect(() => {
    const outOfStock = inventory.filter(p => p.status === 'out-of-stock');
    const lowStock = inventory.filter(p => p.status === 'low-stock');
    if (outOfStock.length > 0 || lowStock.length > 0) {
      let msg = 'Alert: ';
      if (outOfStock.length > 0) msg += `${outOfStock.length} items out of stock. `;
      if (lowStock.length > 0) msg += `${lowStock.length} items are low on stock.`;
      
      setToastMessage(msg);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 6000);
    }
  }, []); // Run on mount only

  const filtered = inventory.filter(p => {
    const matchSearch = (p.name || '').toLowerCase().includes(search.toLowerCase()) || (p.sku || '').includes(search)
    const matchStatus = filterStatus === 'all' || (p.status || 'in-stock') === filterStatus
    const matchFabric = filterFabric === 'all' || p.fabric === filterFabric
    return matchSearch && matchStatus && matchFabric
  })

  const getStatus = (stock, threshold) => {
    if (stock === 0) return 'out-of-stock'
    if (stock <= threshold) return 'low-stock'
    return 'in-stock'
  }

  const saveStock = (id) => {
    const qty = parseInt(editStock)
    if (isNaN(qty) || qty < 0) return
    setInventory(prev => prev.map(p => {
      if (p.id !== id) return p
      const status = getStatus(qty, p.threshold)
      return { ...p, stock: qty, status }
    }))
    setEditingId(null)
  }

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'SKU', 'Category', 'Fabric', 'Color', 'Price', 'Stock', 'Threshold', 'Status'];
    const rows = filtered.map(p => [
      p.id, `"${p.name || ''}"`, p.sku || '', p.category || '', p.fabric || '', p.color || '', p.price || 0, p.stock || 0, p.threshold || 0, p.status || ''
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "inventory_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setToastMessage(`Exported ${filtered.length} items to CSV.`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBulkAdd = () => {
    if (!bulkFile) {
        alert("Please select a file first.");
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const parsed = XLSX.utils.sheet_to_json(worksheet);

            if (Array.isArray(parsed) && parsed.length > 0) {
                let currentMaxId = inventory.length > 0 ? Math.max(...inventory.map(p => p.id)) : 0;
                const newItems = parsed.map((item, index) => {
                  const stock = parseInt(item.stock || item.Stock) || 0;
                  const threshold = parseInt(item.threshold || item.Threshold) || 10;
                  return {
                      ...item,
                      id: currentMaxId + index + 1,
                      name: item.name || item.Name || 'Unnamed Product',
                      sku: item.sku || item.SKU || `NS-BULK-${currentMaxId + index + 1}`,
                      category: item.category || item.Category || 'Saree',
                      fabric: item.fabric || item.Fabric || 'Silk Blend',
                      color: item.color || item.Color || 'Assorted',
                      status: getStatus(stock, threshold),
                      price: parseInt(item.price || item.Price) || 0,
                      originalPrice: (parseInt(item.price || item.Price) || 0) + 2000,
                      stock: stock,
                      threshold: threshold,
                      image: item.image || item.Image || '/assets/saree_red_banarasi.png',
                      inStock: stock > 0
                  };
                });
                setInventory(prev => [...prev, ...newItems]);
                setShowBulkModal(false);
                setBulkFile(null);
                setToastMessage(`Successfully added ${newItems.length} items from Excel.`);
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            } else {
                alert("File is empty or invalid format.");
            }
        } catch (error) {
            console.error(error);
            alert("Error parsing the file. Ensure it's a valid Excel or CSV file.");
        }
    };
    reader.readAsArrayBuffer(bulkFile);
  };

  const addProduct = () => {
    const id = inventory.length > 0 ? Math.max(...inventory.map(p => p.id)) + 1 : 1
    const product = {
      ...newProduct,
      id,
      price: parseInt(newProduct.price),
      originalPrice: parseInt(newProduct.price) + 2000,
      stock: parseInt(newProduct.stock),
      threshold: parseInt(newProduct.threshold),
      status: getStatus(parseInt(newProduct.stock), parseInt(newProduct.threshold)),
      image: newProduct.image || '/assets/saree_red_banarasi.png',
      badge: "New",
      inStock: parseInt(newProduct.stock) > 0,
      rating: 5.0,
      reviews: 0
    }
    setInventory(prev => [...prev, product])
    setShowAddModal(false)
    setNewProduct({ name: '', sku: '', category: 'Saree', fabric: 'Silk Blend', color: '', price: '', stock: '', threshold: 10, image: '' })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewProduct(p => ({ ...p, image: reader.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="inventory-manager">
      {showToast && (
        <div className="toast-notification">
          <div className="toast-icon">⚠️</div>
          <div className="toast-content">{toastMessage}</div>
          <button className="toast-close" onClick={() => setShowToast(false)}>✕</button>
        </div>
      )}

      <div className="admin-page-header">
        <h1>Inventory Manager</h1>
        <p>Track stock levels, set thresholds, and manage your product catalogue.</p>
      </div>

      <div className="admin-tabs" style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(43,10,18,0.1)', marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>
        <button 
          onClick={() => setActiveTab('inventory')} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: activeTab === 'inventory' ? 600 : 400, color: activeTab === 'inventory' ? '#C81E5C' : '#6b4450', borderBottom: activeTab === 'inventory' ? '2px solid #C81E5C' : 'none', paddingBottom: '0.5rem' }}>
          Inventory Management
        </button>
        <button 
          onClick={() => setActiveTab('integrations')} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: activeTab === 'integrations' ? 600 : 400, color: activeTab === 'integrations' ? '#C81E5C' : '#6b4450', borderBottom: activeTab === 'integrations' ? '2px solid #C81E5C' : 'none', paddingBottom: '0.5rem' }}>
          Partner Integrations
        </button>
      </div>

      {activeTab === 'integrations' ? (
        <div className="integrations-section">
          <h2>Third Party Integrations</h2>
          <p style={{ color: '#6b4450', marginBottom: '2rem' }}>Connect and manage external platforms to enhance functionality.</p>
          
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            <div className="admin-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: 48, height: 48, background: 'rgba(200,155,60,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C89B3C' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#2B0A12' }}>Payment Gateways</h3>
                  <div style={{ fontSize: '0.875rem', color: '#0B6E63', fontWeight: 600 }}>Active (Razorpay, Stripe)</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#6b4450', lineHeight: 1.5 }}>
                Syncs daily transaction data and settlements. Transaction fees: 2% on credit cards. 
              </p>
              <button className="action-btn view" style={{ marginTop: '1rem', width: '100%' }}>View Transactions</button>
            </div>
            
            <div className="admin-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: 48, height: 48, background: 'rgba(11,110,99,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B6E63' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#2B0A12' }}>Delivery Partners</h3>
                  <div style={{ fontSize: '0.875rem', color: '#C81E5C', fontWeight: 600 }}>Action Required (Delhivery, BlueDart)</div>
                </div>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#6b4450', lineHeight: 1.5 }}>
                3 shipments pending dispatch. Syncs tracking numbers automatically.
              </p>
              <button className="action-btn view" style={{ marginTop: '1rem', width: '100%' }}>Manage Shipments</button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Summary Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon teal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{inventory.filter(p => (p.status || 'in-stock') === 'in-stock').length}</div>
            <div className="stat-label">In Stock</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon gold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{inventory.filter(p => p.status === 'low-stock').length}</div>
            <div className="stat-label">Low Stock</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon rani">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{inventory.filter(p => p.status === 'out-of-stock').length}</div>
            <div className="stat-label">Out of Stock</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon aubergine">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <div className="stat-info">
            <div className="stat-value">{inventory.reduce((s, p) => s + (p.stock || 0), 0)}</div>
            <div className="stat-label">Total Units</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input placeholder="Search by name or SKU..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <select className="admin-filter-select" value={filterFabric} onChange={e => setFilterFabric(e.target.value)}>
              <option value="all">All Fabrics</option>
              <option value="Silk Blend">Silk Blend</option>
              <option value="Cotton">Cotton</option>
              <option value="Chiffon">Chiffon</option>
              <option value="Tissue Silk">Tissue Silk</option>
              <option value="Chanderi">Chanderi</option>
            </select>
            <select className="admin-filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
            <button className="action-btn view" onClick={exportCSV} title="Export filtered data to CSV">
              Export CSV
            </button>
            <button className="action-btn view" onClick={() => setShowBulkModal(true)} title="Bulk Add via Excel/CSV">
              Bulk Add
            </button>
            <button className="action-btn primary-sm" onClick={() => setShowAddModal(true)}>
              + Add Product
            </button>
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock Qty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(product => (
                <tr key={product.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img src={product.image} alt={product.name} style={{ width: 40, height: 50, objectFit: 'cover', borderRadius: 2 }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{product.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#6b4450' }}>{product.fabric} · {product.color}</div>
                      </div>
                    </div>
                  </td>
                  <td><code style={{ fontSize: '0.75rem', color: '#C89B3C', background: 'rgba(200,155,60,0.1)', padding: '2px 6px', borderRadius: '3px' }}>{product.sku || 'NS-XXXXX'}</code></td>
                  <td style={{ fontSize: '0.82rem' }}>{product.category || 'Saree'}</td>
                  <td style={{ fontWeight: 600 }}>₹{product.price ? product.price.toLocaleString() : '0'}</td>
                  <td>
                    {editingId === product.id ? (
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                          type="number"
                          value={editStock}
                          onChange={e => setEditStock(e.target.value)}
                          style={{ width: 60, padding: '4px 8px', border: '1px solid rgba(43,10,18,0.2)', borderRadius: 4, fontSize: '0.82rem', outline: 'none', fontFamily: 'inherit' }}
                          autoFocus
                        />
                        <button className="action-btn edit" onClick={() => saveStock(product.id)}>✓</button>
                        <button className="action-btn delete" onClick={() => setEditingId(null)}>✗</button>
                      </div>
                    ) : (
                      <span style={{ fontWeight: 600, color: (product.stock || 0) === 0 ? '#C81E5C' : (product.stock || 0) <= (product.threshold || 10) ? '#9A7422' : '#0B6E63' }}>
                        {product.stock || 0}
                      </span>
                    )}
                  </td>
                  <td><span className={`status-badge ${product.status || 'in-stock'}`}>{(product.status || 'in-stock').replace('-', ' ')}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="action-btn edit" onClick={() => { setEditingId(product.id); setEditStock((product.stock || 0).toString()) }}>Edit Stock</button>
                      <button className="action-btn delete" onClick={() => setInventory(prev => prev.filter(p => p.id !== product.id))}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Product</h2>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                {[
                  { label: 'Product Name', key: 'name', type: 'text', placeholder: 'e.g. Mysore Silk Saree' },
                  { label: 'SKU', key: 'sku', type: 'text', placeholder: 'e.g. NS-10009' },
                  { label: 'Price (₹)', key: 'price', type: 'number', placeholder: '12999' },
                  { label: 'Color', key: 'color', type: 'text', placeholder: 'e.g. Teal' },
                  { label: 'Stock Qty', key: 'stock', type: 'number', placeholder: '20' },
                  { label: 'Low Stock Threshold', key: 'threshold', type: 'number', placeholder: '10' },
                ].map(f => (
                  <div key={f.key} className="form-group">
                    <label className="form-label">{f.label}</label>
                    <input
                      type={f.type}
                      className="form-input"
                      placeholder={f.placeholder}
                      value={newProduct[f.key]}
                      onChange={e => setNewProduct(p => ({ ...p, [f.key]: e.target.value }))}
                    />
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}>
                    <option>Saree</option>
                    <option>Ready to Wear</option>
                    <option>Handfree Sarees</option>
                    <option>Sarees with Pocket</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Fabric</label>
                  <select className="form-input" value={newProduct.fabric} onChange={e => setNewProduct(p => ({ ...p, fabric: e.target.value }))}>
                    <option>Silk Blend</option>
                    <option>Cotton</option>
                    <option>Chiffon</option>
                    <option>Tissue Silk</option>
                    <option>Chanderi</option>
                  </select>
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Product Image</label>
                  <input type="file" accept="image/*" className="form-input" onChange={handleImageUpload} style={{ padding: '0.5rem' }} />
                  {newProduct.image && (
                    <img src={newProduct.image} alt="Preview" style={{ width: '80px', height: '100px', objectFit: 'cover', marginTop: '1rem', borderRadius: '4px' }} />
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn view" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="action-btn primary-sm" onClick={addProduct}>Add Product</button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Add Modal */}
      {showBulkModal && (
        <div className="modal-overlay" onClick={() => setShowBulkModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Bulk Add Products</h2>
              <button className="modal-close" onClick={() => setShowBulkModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.875rem', color: '#6b4450', marginBottom: '1rem' }}>
                Upload an Excel (.xlsx, .xls) or CSV file. The file should have columns like Name, SKU, Price, Stock, Category, etc.
              </p>
              <input 
                type="file" 
                accept=".xlsx, .xls, .csv" 
                className="form-input" 
                style={{ width: '100%', padding: '1rem' }}
                onChange={e => setBulkFile(e.target.files[0])}
              />
              {bulkFile && <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#0B6E63' }}>Selected: {bulkFile.name}</p>}
            </div>
            <div className="modal-footer">
              <button className="action-btn view" onClick={() => setShowBulkModal(false)}>Cancel</button>
              <button className="action-btn primary-sm" onClick={handleBulkAdd}>Import Data</button>
            </div>
          </div>
        </div>
      )}

        </>
      )}
    </div>
  )
}
