import { useEffect, useRef } from 'react'
import { heroImages } from '../data/products'
import GoldenRain from './GoldenRain'
import './HeroBanner.css'

export default function HeroBanner({ onShopNow }) {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate')
        }
      })
    }, { threshold: 0.1 })

    if (titleRef.current) observer.observe(titleRef.current)
    if (subtitleRef.current) observer.observe(subtitleRef.current)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const content = el.querySelector('.hero-content')
      if (content) {
        content.style.transform = `perspective(800px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`
      }
    }

    const handleLeave = () => {
      const content = el.querySelector('.hero-content')
      if (content) {
        content.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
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
    <section className="hero" ref={heroRef}>
      <div className="hero-bg">
        <div className="hero-overlay"></div>
        <div className="hero-3d-bg">
          <img src={heroImages.main} alt="Luxury saree" className="hero-img" />
        </div>
      </div>
      <div className="light-rays"></div>
      <GoldenRain />
      <div className="hero-content container">

        <h1 className="hero-title" ref={titleRef}>
          <span className="title-line">Saree made for</span>
          <span className="title-highlight">your best moments</span>
        </h1>
        <p className="hero-description">
          Discover our exclusive collection of handcrafted sarees, blending timeless Indian tradition with contemporary elegance.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={onShopNow}>
            <span>Shop Now</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button className="btn-secondary">
            <span>Explore Collections</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Designs</span>
          </div>
          <div className="stat">
            <span className="stat-number">15k+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">4.8</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>
        <div className="hero-badge" ref={subtitleRef} style={{ marginTop: '3rem', marginBottom: 0 }}>
          <span className="badge-dot"></span>
          <span>Navya Sarees Est. 2025</span>
          <span className="badge-dot"></span>
        </div>
      </div>
    </section>
  )
}
