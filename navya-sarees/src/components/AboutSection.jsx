import { useEffect, useRef } from 'react'
import './AboutSection.css'

export default function AboutSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-reveal')
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    const elements = sectionRef.current.querySelectorAll('.reveal-on-scroll')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-section" ref={sectionRef} id="about">
      <div className="about-container">
        <div className="about-image-grid reveal-on-scroll">
          <div className="about-img main-img">
            <img src="/assets/saree_red_banarasi.png" alt="Heritage Weaver" />
            <div className="img-overlay"></div>
          </div>
          <div className="about-img sub-img-1">
            <img src="/assets/saree_green_kanjeevaram.png" alt="Craftsmanship" />
            <div className="img-overlay"></div>
          </div>
          <div className="about-img sub-img-2">
            <img src="/assets/saree_yellow_paithani.png" alt="Traditional Motifs" />
            <div className="img-overlay"></div>
          </div>
        </div>
        
        <div className="about-content">
          <span className="about-subtitle reveal-on-scroll">Our Heritage</span>
          <h2 className="about-title reveal-on-scroll">A Legacy of <br/><span className="text-accent">Timeless Elegance</span></h2>
          
          <div className="about-text-blocks">
            <p className="reveal-on-scroll delay-1">
              For over three decades, Navya Sarees has been the custodian of India's richest weaving traditions. We collaborate directly with master artisans across Varanasi, Kanchipuram, and Paithan to bring you weaves that are not just garments, but heirlooms.
            </p>
            <p className="reveal-on-scroll delay-2">
              Every thread tells a story of meticulous craftsmanship. Our commitment to authentic zari, pure silks, and age-old dyeing techniques ensures that each Navya Saree is a masterpiece of enduring beauty.
            </p>
          </div>

          <div className="about-stats reveal-on-scroll delay-3">
            <div className="stat-item">
              <span className="stat-number">30+</span>
              <span className="stat-label">Years of Heritage</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Master Weavers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Brides</span>
            </div>
          </div>
          
          <button className="btn-primary about-btn reveal-on-scroll delay-4">
            Discover Our Story
          </button>
        </div>
      </div>
    </section>
  )
}
