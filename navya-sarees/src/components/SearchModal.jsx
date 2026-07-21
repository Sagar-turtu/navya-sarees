import { useState, useRef, useEffect } from 'react'
import { products } from '../data/products'
import './SearchModal.css'

export default function SearchModal({ isOpen, onClose, onProductClick }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const [results, setResults] = useState([])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      if (inputRef.current) {
        setTimeout(() => inputRef.current.focus(), 100)
      }
    } else {
      document.body.style.overflow = ''
      setQuery('')
      setResults([])
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    if (query.trim().length === 0) {
      setResults(products.slice(0, 4))
      return
    }
    const q = query.toLowerCase()
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q)
    )
    setResults(filtered)
  }, [query])

  if (!isOpen) return null

  return (
    <>
      <div className="search-overlay" onClick={onClose}></div>
      <div className="search-modal" onClick={e => e.stopPropagation()}>
        <div className="search-header">
          <div className="search-input-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search for sarees, fabrics, categories..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery('')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12"/>
                </svg>
              </button>
            )}
          </div>
          <button className="search-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="search-body">
          {results.length === 0 ? (
            <div className="search-no-results">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--gray-300)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <p>No results found for "{query}"</p>
            </div>
          ) : (
            <div className="search-results">
              <div className="search-results-header">
                {query ? `Results for "${query}"` : 'Popular Products'}
                <span className="result-count-badge">{results.length} items</span>
              </div>
              <div className="search-results-grid">
                {results.map((product, i) => (
                  <div
                    key={product.id}
                    className="search-result-item"
                    style={{ animationDelay: `${i * 0.05}s` }}
                    onClick={() => { onProductClick(product); onClose() }}
                  >
                    <div className="search-result-img">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="search-result-info">
                      <h4>{product.name}</h4>
                      <div className="search-result-price">
                        <span className="srp-current">₹{product.price.toLocaleString()}</span>
                        <span className="srp-original">₹{product.originalPrice.toLocaleString()}</span>
                      </div>
                      <span className="search-result-badge">{product.badge || product.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
