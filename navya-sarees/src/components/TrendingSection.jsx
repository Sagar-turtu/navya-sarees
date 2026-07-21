import { useRef, useEffect } from 'react'
import { trending } from '../data/products'
import './TrendingSection.css'

function TrendingCard({ item, index, onAddToCart, isWishlisted, onToggleWishlist }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      el.style.transform = `perspective(600px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale3d(1.02,1.02,1.02)`
    }

    const handleLeave = () => {
      el.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div ref={ref} className="trending-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="trending-image">
        <img src={item.image} alt={item.name} />
        <span className="trending-badge">{item.badge}</span>
        <div className="trending-icons">
          <button className={`trending-icon-btn ${isWishlisted ? 'active' : ''}`} onClick={() => onToggleWishlist(item)} title="Add to wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted ? 'var(--rani)' : 'none'} stroke={isWishlisted ? 'var(--rani)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button className="trending-icon-btn" onClick={() => onAddToCart(item)} title="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1"/><circle cx="21" cy="21" r="1"/>
              <path d="M3.06 6.5h18.8l-1.7 10.7a2.5 2.5 0 0 1-2.5 2.3H7.4a2.5 2.5 0 0 1-2.5-2.3L3.06 6.5z"/>
            </svg>
          </button>
        </div>
      </div>
      <div className="trending-info">
        <h3>{item.name}</h3>
        <div className="trending-price">
          <span className="current">₹{item.price.toLocaleString()}</span>
          <span className="original">₹{item.originalPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

export default function TrendingSection({ onAddToCart, wishlistItems = [], onToggleWishlist }) {
  return (
    <section className="trending-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Trending Now</span>
          <h2 className="section-title">Most Popular</h2>
          <p className="section-subtitle">Discover what everyone is talking about</p>
        </div>
        <div className="trending-grid">
          {trending.map((item, index) => (
            <TrendingCard 
              key={item.id} 
              item={item} 
              index={index} 
              onAddToCart={onAddToCart} 
              isWishlisted={wishlistItems.some(w => w.id === item.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
