import { useState } from 'react'
import { pdpImages } from '../data/products'
import './ProductDetail.css'

export default function ProductDetail({ product, onBack, onAddToCart, onBuyNow, onToggleWishlist, isWishlisted }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) return null

  const images = pdpImages[product.id] || [product.image, product.image, product.image]

  return (
    <section className="pdp">
      <div className="container">
        <button className="pdp-back" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Collection
        </button>

        <div className="pdp-layout">
          <div className="pdp-gallery">
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
              <button 
                className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} 
                onClick={() => onToggleWishlist(product)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'var(--rani)' : 'none'} stroke={isWishlisted ? 'var(--rani)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <div className="thumbnail-list">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`thumbnail ${selectedImage === i ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <div className="pdp-breadcrumb">
              <span>Home</span> / <span>Collection</span> / <span className="current">{product.name}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>

            <div className="pdp-rating">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={i <= Math.floor(product.rating) ? '#f59e0b' : '#e5e7eb'} stroke={i <= Math.floor(product.rating) ? '#f59e0b' : 'currentColor'} strokeWidth="1">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
              <span className="pdp-rating-text">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="pdp-price">
              <span className="current">₹{product.price.toLocaleString()}</span>
              <span className="original">₹{product.originalPrice.toLocaleString()}</span>
              <span className="discount">{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
            </div>

            <p className="pdp-tax">Inclusive of all taxes. Free shipping above ₹500.</p>

            <div className="pdp-delivery">
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="4"/><path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
                Free Delivery
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 1 1-9-9"/>
                  <path d="M21 3v6h-6"/>
                </svg>
                7 Days Easy Return
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s-8-4.5-8-11.8V5l8-3 8 3v5.2c0 7.3-8 11.8-8 11.8z"/>
                </svg>
                Secure Checkout
              </span>
            </div>

            {product.inStock ? (
              <>
                <div className="pdp-quantity">
                  <label>Quantity</label>
                  <div className="qty-selector">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                </div>

                <div className="pdp-actions">
                  <button className="btn-add-to-cart" onClick={() => onAddToCart(product, quantity)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="8" cy="21" r="1"/><circle cx="21" cy="21" r="1"/>
                      <path d="M3.06 6.5h18.8l-1.7 10.7a2.5 2.5 0 0 1-2.5 2.3H7.4a2.5 2.5 0 0 1-2.5-2.3L3.06 6.5z"/>
                    </svg>
                    Add to Cart
                  </button>
                  <button className="btn-buy-now" onClick={() => onBuyNow(product, quantity)}>Buy Now</button>
                </div>
              </>
            ) : (
              <div className="pdp-out-of-stock">
                <div className="oos-badge">Currently Out of Stock</div>
                <p>We're restocking soon. Leave your email to get notified when this saree is back in stock.</p>
                <div className="notify-me-form">
                  <input type="email" placeholder="Enter your email address" />
                  <button className="btn-notify-me" onClick={(e) => {
                    e.preventDefault();
                    alert("Thank you! We'll notify you when it's back.");
                    e.target.previousSibling.value = '';
                  }}>Notify Me</button>
                </div>
              </div>
            )}

            <div className="pdp-accordion">
              <AccordionItem title="Product Details">
                <div className="product-specs">
                  <div className="spec-row"><span>SKU</span><span>NS-{product.id}00{product.id}</span></div>
                  <div className="spec-row"><span>Fabric</span><span>{product.fabric}</span></div>
                  <div className="spec-row"><span>Saree Work</span><span>{product.work}</span></div>
                  <div className="spec-row"><span>Saree Length</span><span>5.5 meters</span></div>
                  <div className="spec-row"><span>Blouse</span><span>Running blouse piece</span></div>
                </div>
              </AccordionItem>
              <AccordionItem title="Shipping & Returns">
                <p className="accordion-text">
                  Free shipping on orders above ₹500. Orders are dispatched within 24 hours. 
                  7-day easy return policy for unused and undamaged products.
                </p>
              </AccordionItem>
              <AccordionItem title="Care Instructions">
                <p className="accordion-text">
                  Dry clean only. Store in a cool, dry place. Avoid direct sunlight to maintain color quality.
                </p>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AccordionItem({ title, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`accordion-item ${open ? 'open' : ''}`}>
      <button className="accordion-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  )
}
