import { useRef, useEffect } from 'react'
import { categories } from '../data/products'
import './ShopByCategorySection.css'

function CategoryCard({ cat, onClick, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const inner = el.querySelector('.cat-image')
      if (inner) {
        inner.style.transform = `perspective(500px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale3d(1.03,1.03,1.03)`
      }
    }

    const handleLeave = () => {
      const inner = el.querySelector('.cat-image')
      if (inner) {
        inner.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
      }
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div ref={ref} className="cat-item fade-in-up" style={{ animationDelay: `${index * 0.1}s` }} onClick={onClick}>
      <div className="cat-image">
        <img src={cat.image} alt={cat.name} />
        <div className="cat-overlay"></div>
      </div>
      <div className="cat-info">
        <h3>{cat.name}</h3>
        <span className="cat-count">{cat.count}</span>
      </div>
    </div>
  )
}

export default function ShopByCategorySection({ onProductsClick }) {
  return (
    <section className="shop-cat-section" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Browse</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find your perfect saree from our curated collections</p>
        </div>
        <div className="cat-grid">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.name} cat={cat} index={i} onClick={() => onProductsClick(cat.name)} />
          ))}
        </div>
      </div>
    </section>
  )
}
