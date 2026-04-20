import Logo from './Logo'
import './Footer.css'
const links = {
  Services: ['Smartphone Repair','Laptop Repair','TV Repair','Gaming Console','Camera Repair','Home Appliances'],
  Company: ['About VoltFix','Our Technicians','Careers','Press Kit','Blog'],
  Support: ['Track Repair','Book Pickup','FAQ','Warranty Policy','Contact Us'],
}
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo size={32} />
          <p className="footer__tagline">India's most trusted electronics service center. We repair everything that runs on electricity.</p>
          <div className="footer__contact">
            <div className="footer__contact-item"><span>📞</span><span>1800-VOLTFIX (Free)</span></div>
            <div className="footer__contact-item"><span>✉️</span><span>repair@voltfix.in</span></div>
            <div className="footer__contact-item"><span>📍</span><span>Chennai · Mumbai · Delhi · Bangalore</span></div>
            <div className="footer__contact-item"><span>🕐</span><span>Mon–Sat · 8am–9pm · Sun 10am–6pm</span></div>
          </div>
        </div>
        {Object.entries(links).map(([category, items]) => (
          <div className="footer__col" key={category}>
            <h4 className="footer__col-title">{category}</h4>
            <ul className="footer__col-links">
              {items.map(item => <li key={item}><a href="#">{item}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <span className="footer__copy">© 2025 VoltFix Electronics Pvt. Ltd. All rights reserved.</span>
          <div className="footer__badges">
            <span className="footer__badge">🔒 SSL Secured</span>
            <span className="footer__badge">✅ ISO 9001 Certified</span>
            <span className="footer__badge">⭐ 4.9/5 Rating</span>
          </div>
        </div>
      </div>
    </footer>
  )
}