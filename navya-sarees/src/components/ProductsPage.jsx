import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { products } from '../data/products'
import './ProductsPage.css'

const colors = ['#fff', '#dc2626', '#f97316', '#eab308', '#22c55e', '#64748b', '#3b82f6', '#a855f7', '#000', '#ec4899']

export default function ProductsPage({ onProductClick, onAddToCart, onToggleWishlist, wishlistItems = [], initialCategory }) {
  const [filtersOpen, setFiltersOpen] = useState(typeof window !== 'undefined' ? window.innerWidth > 968 : true)
  const [selectedCategories, setSelectedCategories] = useState([])

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategories([initialCategory])
    }
  }, [initialCategory])

  const [priceRange, setPriceRange] = useState([0, 50000])
  const [selectedColors, setSelectedColors] = useState([])
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedFabrics, setSelectedFabrics] = useState([])
  const [selectedWorks, setSelectedWorks] = useState([])
  const [showInStock, setShowInStock] = useState(false)

  const resetFilters = () => {
    setSelectedCategories([])
    setPriceRange([0, 50000])
    setSelectedColors([])
    setSelectedTypes([])
    setSelectedFabrics([])
    setSelectedWorks([])
    setShowInStock(false)
  }

  const toggleFilter = (arr, setter, value) => {
    setter(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value])
  }

  const filteredProducts = products.filter(p => {
    if (selectedCategories.length && !selectedCategories.includes(p.category)) return false
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false
    if (selectedColors.length && !selectedColors.includes(p.color)) return false
    if (selectedTypes.length && !selectedTypes.includes(p.type)) return false
    if (selectedFabrics.length && !selectedFabrics.includes(p.fabric)) return false
    if (selectedWorks.length && !selectedWorks.includes(p.work)) return false
    if (showInStock && !p.inStock) return false
    return true
  })

  return (
    <section className="products-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Collection</h1>
          <p>Discover the perfect saree for every occasion</p>
        </div>
      </div>

      <div className="container">
        <div className="products-layout">
          {filtersOpen && (
            <div className="filter-overlay" onClick={() => setFiltersOpen(false)} aria-label="Close filters"></div>
          )}
          <aside className={`filter-sidebar ${filtersOpen ? 'open' : ''}`}>
            <div className="filter-header">
              <h3>Filters</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button className="reset-btn" onClick={resetFilters}>Reset</button>
                <button className="mobile-close-filter" onClick={() => setFiltersOpen(false)} aria-label="Close Filters">✕</button>
              </div>
            </div>

            <FilterGroup title="Category">
              {['Bridal Collection', 'Silk Sarees', 'Cotton Sarees', 'Party Wear', 'Daily Wear', 'Festival Collection'].map(cat => (
                <label key={cat} className="filter-label">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </FilterGroup>

            <FilterGroup title="Price Range">
              <div className="price-range">
                <div className="price-inputs">
                  <input type="number" value={priceRange[0]} onChange={e => setPriceRange([+e.target.value, priceRange[1]])} min={0} max={50000} />
                  <span>to</span>
                  <input type="number" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} min={0} max={50000} />
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={500}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                  className="range-slider"
                />
                <div className="price-labels">
                  <span>₹0</span>
                  <span>₹50,000</span>
                </div>
              </div>
            </FilterGroup>

            <FilterGroup title="Color">
              <div className="color-swatches">
                {colors.map(c => (
                  <button
                    key={c}
                    className={`color-swatch ${selectedColors.includes(c) ? 'active' : ''}`}
                    style={{ background: c, border: c === '#fff' ? '2px solid #e5e7eb' : 'none' }}
                    onClick={() => toggleFilter(selectedColors, setSelectedColors, c)}
                    aria-label={`Color ${c}`}
                  />
                ))}
              </div>
            </FilterGroup>

            <FilterGroup title="Type">
              {['Bandhani', 'Embroidery', 'Kanjeevaram', 'Swarovski', 'Plain', 'Patola', 'Paithani', 'Baluchari'].map(t => (
                <label key={t} className="filter-label">
                  <input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggleFilter(selectedTypes, setSelectedTypes, t)} />
                  <span>{t}</span>
                </label>
              ))}
            </FilterGroup>

            <FilterGroup title="Fabric">
              {['Chanderi', 'Chiffon', 'Cotton', 'Silk Blend', 'Tissue Silk'].map(f => (
                <label key={f} className="filter-label">
                  <input type="checkbox" checked={selectedFabrics.includes(f)} onChange={() => toggleFilter(selectedFabrics, setSelectedFabrics, f)} />
                  <span>{f}</span>
                </label>
              ))}
            </FilterGroup>

            <FilterGroup title="Work">
              {['Embroidery', 'Minakari', 'Printed', 'Top Dyed', 'Woven', 'Woven (Dual Tone)', 'Zari'].map(w => (
                <label key={w} className="filter-label">
                  <input type="checkbox" checked={selectedWorks.includes(w)} onChange={() => toggleFilter(selectedWorks, setSelectedWorks, w)} />
                  <span>{w}</span>
                </label>
              ))}
            </FilterGroup>

            <FilterGroup title="Availability">
              <label className="filter-label">
                <input type="checkbox" checked={showInStock} onChange={() => setShowInStock(!showInStock)} />
                <span>In Stock</span>
              </label>
            </FilterGroup>
          </aside>

          <div className="products-area">
            <div className="products-toolbar">
              <button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/>
                </svg>
                {filtersOpen ? 'Hide Filters' : 'Show Filters'}
              </button>
              <span className="result-count">{filteredProducts.length} products found</span>
            </div>
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={() => onProductClick(product)}
                  onAddToCart={() => onAddToCart(product)}
                  onToggleWishlist={() => onToggleWishlist(product)}
                  onProductClick={() => onProductClick(product)}
                  isWishlisted={wishlistItems.some(w => w.id === product.id)}
                />
              ))}
              {filteredProducts.length === 0 && <p className="no-results">No products match your filters.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FilterGroup({ title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="filter-group">
      <button className="filter-group-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
          <polyline points="6 15 12 9 18 15"/>
        </svg>
      </button>
      {open && <div className="filter-group-body">{children}</div>}
    </div>
  )
}
