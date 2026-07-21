import { useState, useRef, useEffect } from 'react'
import { pdpImages } from '../data/products'
import './ProductCard.css'

export default function ProductCard({ product, onQuickView, onAddToCart, onToggleWishlist, onProductClick, isWishlisted }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const px = ((e.clientX - rect.left) / rect.width) * 100
      const py = ((e.clientY - rect.top) / rect.height) * 100
      el.style.setProperty('--rx', `${y * -10}deg`)
      el.style.setProperty('--ry', `${x * 10}deg`)
      el.style.setProperty('--mx', `${px}%`)
      el.style.setProperty('--my', `${py}%`)
      el.style.transform = `perspective(600px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) scale3d(1.02,1.02,1.02)`
    }

    const handleLeave = () => {
      el.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div className="product-card" ref={cardRef} onClick={onProductClick}>
      <div className="product-image">
        <div className={`image-skeleton ${imgLoaded ? 'loaded' : ''}`}></div>
        
        <div className="carousel-track">
          {(pdpImages[product.id] || [product.image, product.image, product.image]).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} view ${idx + 1}`}
              onLoad={() => { if (idx === 0) setImgLoaded(true) }}
              className={imgLoaded ? 'loaded' : ''}
            />
          ))}
        </div>

        {!product.inStock && (
          <div className="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product) }}
          aria-label="Add to wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'var(--rani)' : 'none'} stroke={isWishlisted ? 'var(--rani)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        {product.inStock ? (
          <button className="card-quickadd" onClick={(e) => { e.stopPropagation(); onAddToCart() }}>
            Add to Cart
          </button>
        ) : (
          <button className="card-quickadd out-of-stock-btn" onClick={(e) => { e.stopPropagation(); onProductClick() }}>
            Notify Me
          </button>
        )}
      </div>
      <div className="product-info">
        <div className="product-rating">
          {[1,2,3,4,5].map(i => (
            <svg key={i} className={`star ${i <= Math.floor(product.rating) ? 'star-filled' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill={i <= Math.floor(product.rating) ? '#f59e0b' : '#e5e7eb'} stroke={i <= Math.floor(product.rating) ? '#f59e0b' : 'currentColor'} strokeWidth="1">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          ))}
          <span className="rating-count">({product.reviews})</span>
        </div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="current-price">₹{product.price.toLocaleString()}</span>
          <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
          <span className="discount">{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
        </div>
      </div>
    </div>
  )
}
