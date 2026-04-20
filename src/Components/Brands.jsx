import './Brands.css'
const brands = ['Apple','Samsung','Sony','LG','OnePlus','Xiaomi','Dell','HP','Lenovo','Asus','Microsoft','Google','Motorola','Realme','Philips','Panasonic','Bosch','Whirlpool']
export default function Brands() {
  return (
    <section id="brands" className="brands">
      <div className="brands__inner">
        <div className="section-header">
          <div className="section-tag">// SUPPORTED BRANDS</div>
          <h2 className="section-title">We Repair <span>Every Brand</span></h2>
          <p className="section-sub">Authorized support for 50+ brands and expert repair coverage across every major device family.</p>
        </div>
        <div className="brands__track-wrapper">
          <div className="brands__track">
            {[...brands,...brands].map((b,i) => (
              <div className="brand-chip" key={i}><span className="brand-chip__dot" />{b}</div>
            ))}
          </div>
        </div>
        <div className="brands__track-wrapper brands__track-wrapper--reverse">
          <div className="brands__track brands__track--reverse">
            {[...brands,...brands].map((b,i) => (
              <div className="brand-chip brand-chip--orange" key={i}><span className="brand-chip__dot brand-chip__dot--orange" />{b}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}