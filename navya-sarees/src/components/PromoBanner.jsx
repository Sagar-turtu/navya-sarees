import { useState, useEffect } from 'react'
import './PromoBanner.css'

export default function PromoBanner({ onExplore }) {
  const [activeAd, setActiveAd] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('navya_campaigns')
    if (saved) {
      try {
        const campaigns = JSON.parse(saved)
        // Find the first active campaign designed for the Homepage Promo Banner
        const ad = campaigns.find(c => c.status === 'active' && c.position.includes('Promo Banner'))
        if (ad) setActiveAd(ad)
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  const title = activeAd ? activeAd.name : "Festive Collection Sale"
  const subtitle = activeAd ? `Don't miss out on ${activeAd.discount} - Limited Time Offer!` : "Up to 40% Off on Handloom Kanjeevarams & Banarasi Silks"

  return (
    <section className="promo-banner">
      <div className="promo-banner-content container">
        <h2 className="promo-title">{title}</h2>
        <p className="promo-subtitle">{subtitle}</p>
        <button className="btn-primary promo-btn" onClick={onExplore}>
          Explore Offers
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
      <div className="promo-overlay"></div>
    </section>
  )
}
