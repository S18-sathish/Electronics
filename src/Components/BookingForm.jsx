import { useState } from 'react'
import './BookingForm.css'
const deviceTypes = ['Smartphone','Laptop / PC','Television','Gaming Console','Camera / Audio','Home Appliance','Wearable / IoT','Printer / Office','Other']
const issues = ['Screen Damage','Battery Issue','Water Damage','Not Turning On','Charging Problem','Software / OS Issue','Overheating','Audio / Speaker','Port / Connector','Other']
export default function BookingForm() {
  const [form, setForm] = useState({ name:'', phone:'', email:'', device:'', brand:'', issue:'', desc:'', pickup:'' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k,v) => setForm(f => ({...f,[k]:v}))
  const handleSubmit = (e) => {
    e.preventDefault(); setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1800)
  }
  if (submitted) return (
    <section id="book-repair" className="booking">
      <div className="booking__inner">
        <div className="booking__success">
          <div className="booking__success-icon">✅</div>
          <h2 className="booking__success-title">Repair Request Received!</h2>
          <p>Our team will contact you within <strong style={{color:'var(--cyan)'}}>30 minutes</strong> to confirm your pickup slot.</p>
          <div className="booking__success-id">REF# VF-{Date.now().toString().slice(-6)}</div>
          <button className="btn-secondary" onClick={() => setSubmitted(false)}>Book Another Repair</button>
        </div>
      </div>
    </section>
  )
  return (
    <section id="book-repair" className="booking">
      <div className="booking__inner">
        <div className="booking__left">
          <div className="section-tag">// BOOK NOW</div>
          <h2 className="section-title">Get Your Device<br /><span>Fixed Today</span></h2>
          <p style={{color:'var(--muted)',fontSize:16,lineHeight:1.7,marginBottom:32}}>Share your device details and preferred pickup slot. We’ll confirm and dispatch a technician for free doorstep service.</p>
          <div className="booking__perks">
            {[['⚡','Same Day Service','Most repairs done within 24hrs'],['🚚','Free Pickup & Drop','We come to your door'],['🛡️','180 Day Warranty','On all parts & labor'],['💰','No Fix No Charge','Zero risk to you']].map(([icon,title,sub]) => (
              <div className="booking__perk" key={title}>
                <span className="booking__perk-icon">{icon}</span>
                <div><div className="booking__perk-title">{title}</div><div className="booking__perk-sub">{sub}</div></div>
              </div>
            ))}
          </div>
        </div>
        <form className="booking__form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">YOUR NAME *</label>
              <input className="form-input" placeholder="Arjun Mehta" required value={form.name} onChange={e=>set('name',e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">PHONE *</label>
              <input className="form-input" placeholder="+91 98765 43210" required value={form.phone} onChange={e=>set('phone',e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">EMAIL ADDRESS *</label>
            <input className="form-input" type="email" placeholder="you@example.com" required value={form.email} onChange={e=>set('email',e.target.value)} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">DEVICE TYPE *</label>
              <select className="form-input" required value={form.device} onChange={e=>set('device',e.target.value)}>
                <option value="">Select device...</option>
                {deviceTypes.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">BRAND / MODEL</label>
              <input className="form-input" placeholder="e.g. Samsung Galaxy S24" value={form.brand} onChange={e=>set('brand',e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">ISSUE TYPE *</label>
            <div className="form-chips">
              {issues.map(issue=>(
                <button type="button" key={issue} className={`form-chip ${form.issue===issue ? 'form-chip--active':''}`} onClick={()=>set('issue',issue)}>{issue}</button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">DESCRIBE THE PROBLEM</label>
            <textarea className="form-input form-textarea" placeholder="Tell us more about the issue..." rows={3} value={form.desc} onChange={e=>set('desc',e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">PREFERRED PICKUP DATE *</label>
            <input className="form-input" type="date" required value={form.pickup} onChange={e=>set('pickup',e.target.value)} min={new Date().toISOString().split('T')[0]} />
          </div>
          <button type="submit" className="btn-primary booking__submit" disabled={loading}>
            {loading ? '⏳ PROCESSING...' : '⚡ Book Free Pickup'}
          </button>
        </form>
      </div>
    </section>
  )
}