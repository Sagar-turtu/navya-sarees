import { useMemo } from 'react'
import './ParticleBackground.css'

export default function ParticleBackground() {
  const particles = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      size: `${8 + (i % 3) * 8}px`,
      left: `${(i * 8.8 + 3) % 100}%`,
      top: `${(i * 7.3 + 7) % 100}%`,
      delay: `${i * 1.2}s`,
      duration: `${15 + (i % 5) * 5}s`,
      opacity: 0.04 + (i % 4) * 0.02,
      rotation: `${i * 37}deg`,
    })), []
  )

  return (
    <div className="particle-bg" aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className="particle-star"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
            transform: `rotate(${p.rotation})`,
          }}
        />
      ))}
    </div>
  )
}
