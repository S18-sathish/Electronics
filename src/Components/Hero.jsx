import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Hero.css'

const stats = [
  { value: '50K+', label: 'Devices Repaired' },
  { value: '98%', label: 'Success Rate' },
  { value: '24hr', label: 'Turnaround' },
  { value: '5yr', label: 'Warranty' },
]
const words = ['Smartphones', 'Laptops', 'Tablets', 'TVs', 'Appliances', 'Consoles']

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => { setWordIdx(i => (i + 1) % words.length); setFade(true) }, 300)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  const navigate = useNavigate()

  return (
    <section className="hero" id="hero">
      <div className="hero__grid" />
      <div className="hero__radial" />
      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, letterSpacing: 2 }}>CERTIFIED REPAIR EXPERTS</span>
        </div>
        <h1 className="hero__title">
          WE FIX YOUR<br />
          <span className={`hero__rotating ${fade ? 'fade-in' : 'fade-out'}`}>{words[wordIdx]}</span>
        </h1>
        <p className="hero__subtitle">
          VoltFix is India’s fastest electronics repair service. From phones and laptops to home appliances — we bring premium repairs to your doorstep.
        </p>
        <div className="hero__actions">
          <button className="btn-primary" onClick={() => navigate('/book-repair')}>
            ⚡ Book a Repair
          </button>
          <button className="btn-secondary" onClick={() => navigate('/services')}>
            Explore Services
          </button>
        </div>
        <div className="hero__stats">
          {stats.map(s => (
            <div className="hero__stat" key={s.label}>
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__device-ring" />
        <div className="hero__device-ring hero__device-ring--2" />
        <div className="hero__device-center">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <rect x="15" y="15" width="90" height="90" rx="8" fill="#0d1420" stroke="#1a2d4a" strokeWidth="1.5"/>
            <rect x="40" y="40" width="40" height="40" rx="3" fill="#111c2e" stroke="#00e5ff" strokeWidth="1"/>
            <rect x="47" y="47" width="26" height="26" rx="2" fill="#0d1420" stroke="#00e5ff" strokeWidth="0.5" opacity="0.6"/>
            {[48,56,64,72].map(y => (
              <g key={y}>
                <line x1="36" y1={y} x2="40" y2={y} stroke="#00e5ff" strokeWidth="1.5"/>
                <line x1="80" y1={y} x2="84" y2={y} stroke="#00e5ff" strokeWidth="1.5"/>
              </g>
            ))}
            {[48,56,64,72].map(x => (
              <g key={x}>
                <line x1={x} y1="36" x2={x} y2="40" stroke="#00e5ff" strokeWidth="1.5"/>
                <line x1={x} y1="80" x2={x} y2="84" stroke="#00e5ff" strokeWidth="1.5"/>
              </g>
            ))}
            <polyline points="15,30 30,30 30,40" stroke="#ff6b00" strokeWidth="1" fill="none" opacity="0.7"/>
            <polyline points="105,80 90,80" stroke="#ff6b00" strokeWidth="1" fill="none" opacity="0.7"/>
            <circle cx="25" cy="25" r="4" fill="#ff6b00" opacity="0.8"/>
            <circle cx="95" cy="25" r="4" fill="#00e5ff" opacity="0.6"/>
            <circle cx="25" cy="95" r="4" fill="#00e5ff" opacity="0.6"/>
            <circle cx="95" cy="95" r="4" fill="#ff6b00" opacity="0.8"/>
            <text x="60" y="64" textAnchor="middle" fontFamily="Orbitron,monospace" fontSize="10" fontWeight="900" fill="#00e5ff">VF</text>
          </svg>
        </div>
        <div className="hero__orbit hero__orbit--1">⚡</div>
        <div className="hero__orbit hero__orbit--2">🔧</div>
        <div className="hero__orbit hero__orbit--3">📱</div>
        <div className="hero__orbit hero__orbit--4">💻</div>
      </div>
    </section>
  )
}