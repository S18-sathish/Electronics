import { useState } from 'react'
import './Testimonials.css'
const reviews = [
  { name:'Arjun Mehta', role:'Photographer', rating:5, text:'My DSLR sensor had a major issue. VoltFix not only repaired it perfectly but also cleaned the lens assembly. Camera is now better than when I bought it!', device:'Canon EOS R5', avatar:'AM' },
  { name:'Priya Krishnan', role:'Software Engineer', rating:5, text:'Dropped my MacBook Pro in water. Thought it was a goner. VoltFix recovered everything within 24 hours. Absolutely incredible work!', device:'MacBook Pro 14"', avatar:'PK' },
  { name:'Rohan Sharma', role:'Content Creator', rating:5, text:'PS5 HDMI port was gone after a mishap. Gaming stores quoted crazy prices. VoltFix did it in 6 hours at half the cost. Gaming is back!', device:'PlayStation 5', avatar:'RS' },
  { name:'Sneha Iyer', role:'Entrepreneur', rating:5, text:'My Samsung OLED TV had a backlight failure. VoltFix diagnosed it remotely, sent a technician, and fixed it on-site. Zero hassle experience.', device:'Samsung OLED 65"', avatar:'SI' },
  { name:'Vikram Nair', role:'Doctor', rating:5, text:'iPhone screen shattered before an important presentation. VoltFix sent someone to my clinic for pickup and delivered it in 4 hours. Life saver!', device:'iPhone 15 Pro', avatar:'VN' },
  { name:'Deepa Rajan', role:'Teacher', rating:5, text:'My washing machine PCB burnt out. Electricians quoted replacement. VoltFix repaired the board itself and saved me ₹15,000. Highly recommended!', device:'LG Washing Machine', avatar:'DR' },
]
export default function Testimonials() {
  const [active, setActive] = useState(0)
  return (
    <section id="reviews" className="testimonials">
      <div className="testimonials__inner">
        <div className="section-header">
          <div className="section-tag">// CUSTOMER STORIES</div>
          <h2 className="section-title">Trusted by <span>50,000+</span></h2>
          <p className="section-sub">Real customers. Real repairs. Real results that keep devices working longer.</p>
        </div>
        <div className="testimonials__featured">
          <div className="testimonial-main">
            <div className="testimonial-main__stars">{'★'.repeat(reviews[active].rating)}</div>
            <p className="testimonial-main__text">"{reviews[active].text}"</p>
            <div className="testimonial-main__author">
              <div className="testimonial-main__avatar">{reviews[active].avatar}</div>
              <div>
                <div className="testimonial-main__name">{reviews[active].name}</div>
                <div className="testimonial-main__role">{reviews[active].role}</div>
              </div>
              <div className="testimonial-main__device">🔧 {reviews[active].device}</div>
            </div>
          </div>
          <div className="testimonials__list">
            {reviews.map((r,i) => (
              <button key={i} className={`testimonial-thumb ${active===i ? 'testimonial-thumb--active' : ''}`} onClick={() => setActive(i)}>
                <div className="testimonial-thumb__avatar">{r.avatar}</div>
                <div>
                  <div className="testimonial-thumb__name">{r.name}</div>
                  <div className="testimonial-thumb__device">{r.device}</div>
                </div>
                <div className="testimonial-thumb__stars">{'★'.repeat(r.rating)}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}