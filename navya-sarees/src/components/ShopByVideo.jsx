import { useRef, useEffect } from 'react'
import { shopByVideos } from '../data/products'
import './ShopByVideo.css'

function VideoCard({ video, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const thumb = el.querySelector('.video-thumbnail')
      if (thumb) {
        thumb.style.transform = `perspective(500px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) scale3d(1.03,1.03,1.03)`
      }
    }

    const handleLeave = () => {
      const thumb = el.querySelector('.video-thumbnail')
      if (thumb) {
        thumb.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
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
    <div ref={ref} className="video-card fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
      <div className="video-thumbnail">
        <img src={video.thumbnail} alt={video.title} />
        <div className="video-overlay">
          <div className="play-button">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1">
              <polygon points="8,5 19,12 8,19" fill="white"/>
            </svg>
          </div>
        </div>
        <span className="video-duration">{video.duration}</span>
      </div>
      <div className="video-info">
        <h3>{video.title}</h3>
        <span className="video-views">{video.views} views</span>
      </div>
    </div>
  )
}

export default function ShopByVideo() {
  return (
    <section className="video-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Learn & Inspire</span>
          <h2 className="section-title">Shop by Video</h2>
          <p className="section-subtitle">Watch and explore our curated video collection</p>
        </div>
        <div className="video-grid">
          {shopByVideos.map((video, i) => (
            <VideoCard key={i} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
