import './NewArrivals.css'
import ProductCard from './ProductCard'
import { products } from '../data/products'

export default function NewArrivals({ onProductClick, onAddToCart, onToggleWishlist, wishlistItems = [] }) {
  const newProducts = products.slice(0, 4)

  return (
    <section className="new-arrivals" id="new-arrivals">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Collection</span>
          <h2 className="section-title">New Arrivals</h2>
          <p className="section-subtitle">
            Explore our latest collection of handcrafted sarees
          </p>
        </div>
        <div className="product-grid">
          {newProducts.map((product, index) => (
            <div key={product.id} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProductCard
                product={product}
                onQuickView={() => onProductClick(product)}
                onAddToCart={() => onAddToCart(product)}
                onToggleWishlist={() => onToggleWishlist(product)}
                onProductClick={() => onProductClick(product)}
                isWishlisted={wishlistItems.some(w => w.id === product.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
