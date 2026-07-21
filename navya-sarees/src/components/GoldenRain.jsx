import './GoldenRain.css'

const drops = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 5.2) % 100}%`,
  delay: `${i * 0.7}s`,
  duration: `${6 + (i % 5) * 2}s`,
  height: `${20 + (i % 4) * 10}px`,
  opacity: 0.1 + (i % 4) * 0.05,
}))

export default function GoldenRain() {
  return (
    <div className="golden-rain-container" aria-hidden="true">
      {drops.map((d, i) => (
        <div
          key={i}
          className="golden-drop"
          style={{
            left: d.left,
            animationDelay: d.delay,
            animationDuration: d.duration,
            height: d.height,
            opacity: d.opacity,
          }}
        />
      ))}
    </div>
  )
}
