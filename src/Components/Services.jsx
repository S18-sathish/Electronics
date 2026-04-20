import { useState } from 'react'
import './Services.css'

const services = [
  { icon: '📱', title: 'Smartphones', color: '#00e5ff', desc: 'Screen replacement, battery swap, water damage recovery, charging port repair, software issues for all brands.', items: ['Screen Replacement','Battery Replacement','Water Damage','Charging Port','Camera Repair'] },
  { icon: '💻', title: 'Laptops & PCs', color: '#ff6b00', desc: 'Motherboard repair, RAM upgrades, SSD replacement, keyboard, display, cooling system cleaning and more.', items: ['Motherboard Repair','RAM/SSD Upgrade','Display Replacement','Keyboard Repair','Virus Removal'] },
  { icon: '📺', title: 'Televisions', color: '#00e5ff', desc: 'LED/LCD/OLED panel repair, backlight fix, HDMI port, remote issues, smart TV software troubleshooting.', items: ['Panel Repair','Backlight Fix','HDMI Port Repair','Power Board','Smart TV Setup'] },
  { icon: '🎮', title: 'Gaming Consoles', color: '#ff6b00', desc: 'PS5, Xbox, Nintendo Switch — disc drive, HDMI, overheating, controller repair and network issues.', items: ['Disc Drive Fix','HDMI Repair','Overheating Fix','Controller Repair','Data Recovery'] },
  { icon: '📷', title: 'Cameras & Audio', color: '#00e5ff', desc: 'DSLR, mirrorless, action cameras, headphones, speakers — lens, sensor, audio jack and circuit repair.', items: ['Lens Repair','Sensor Cleaning','Audio Jack Fix','Speaker Repair','Firmware Update'] },
  { icon: '🏠', title: 'Home Appliances', color: '#ff6b00', desc: 'Microwave, washing machine, refrigerator, AC units — PCB, motor, compressor and control panel repairs.', items: ['PCB Repair','Motor Replacement','Compressor Fix','Control Panel','Gas Refill'] },
  { icon: '⌚', title: 'Wearables & IoT', color: '#00e5ff', desc: 'Smartwatches, fitness bands, smart home devices — screen, battery, sensor and connectivity fixes.', items: ['Screen Fix','Battery Swap','Sensor Repair','Strap Replacement','Software Fix'] },
  { icon: '🖨️', title: 'Printers & Office', color: '#ff6b00', desc: 'Inkjet, laser printers, scanners — head cleaning, paper jam, toner, connectivity and driver issues.', items: ['Head Cleaning','Paper Jam Fix','Toner Replacement','Network Setup','Driver Install'] },
]

export default function Services() {
  const [hovered, setHovered] = useState(null)
  return (
    <section id="services" className="services">
      <div className="section-header">
        <div className="section-tag">// WHAT WE REPAIR</div>
        <h2 className="section-title">All Electronics.<br /><span>One Destination.</span></h2>
        <p className="section-sub">From pocket-sized gadgets to full home entertainment systems, VoltFix makes repairs fast, reliable, and easy.</p>
      </div>
      <div className="services__grid">
        {services.map((s, i) => (
          <div key={s.title} className={`service-card ${hovered === i ? 'service-card--hovered' : ''}`}
            style={{ '--card-color': s.color }}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
            <div className="service-card__corner service-card__corner--tl" />
            <div className="service-card__corner service-card__corner--br" />
            <div className="service-card__icon">{s.icon}</div>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__desc">{s.desc}</p>
            <ul className="service-card__items">
              {s.items.map(item => (
                <li key={item}><span className="service-card__dot" />{item}</li>
              ))}
            </ul>
            <div className="service-card__cta">Get Quote →</div>
          </div>
        ))}
      </div>
    </section>
  )
}