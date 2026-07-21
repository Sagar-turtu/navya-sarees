import { useEffect } from 'react'
import './WishlistDrawer.css'

export default function WishlistDrawer({ isOpen, onClose, wishlistItems, onRemoveItem, onAddToCart }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null

  return (
    <>
      <div className="wishlist-overlay" onClick={onClose}></div>
      <div className={`wishlist-drawer ${isOpen ? 'open' : ''}`}>
        <div className="wishlist-header">
          <h2>My Favorites ({wishlistItems.length})</h2>
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="wishlist-body">
          {wishlistItems.length === 0 ? (
            <div className="empty-wishlist">
              <div className="empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <p>Your wishlist is empty</p>
              <button className="btn-primary" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            <div className="wishlist-items">
              {wishlistItems.map(item => (
                <div key={item.id} className="wishlist-item">
                  <img src={item.image} alt={item.name} className="wishlist-item-image" />
                  <div className="wishlist-item-details">
                    <h3 className="wishlist-item-name">{item.name}</h3>
                    <p className="wishlist-item-price">₹{item.price.toLocaleString()}</p>
                    <div className="wishlist-item-actions">
                      <button 
                        className="btn-add-to-cart-small" 
                        onClick={() => {
                          onAddToCart(item, 1)
                          onRemoveItem(item.id)
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => onRemoveItem(item.id)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
