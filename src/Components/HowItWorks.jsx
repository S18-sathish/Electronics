import './HowItWorks.css'
const steps = [
  { num: '01', icon: '📋', title: 'Book Online', desc: 'Fill out our quick repair form with your device details and issue. Get an instant quote estimate in seconds.' },
  { num: '02', icon: '🚚', title: 'Free Pickup', desc: 'Our technician arrives at your doorstep to collect the device. Zero transport hassle, fully insured pickup.' },
  { num: '03', icon: '🔬', title: 'Diagnosis', desc: 'Certified engineers run a complete diagnostic test and send you a detailed report with repair options.' },
  { num: '04', icon: '⚙️', title: 'Expert Repair', desc: 'Only genuine parts, advanced tools, and experienced hands. Most repairs completed within 24 hours.' },
  { num: '05', icon: '✅', title: 'QA Testing', desc: 'Every device passes a 50-point quality check before it leaves our lab. No shortcuts, ever.' },
  { num: '06', icon: '🏠', title: 'Fast Delivery', desc: 'Your device is delivered back to you with a service warranty card. Happy customer, guaranteed.' },
]
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="hiw">
      <div className="hiw__bg" />
      <div className="hiw__inner">
        <div className="section-header">
          <div className="section-tag">// PROCESS</div>
          <h2 className="section-title">How It <span>Works</span></h2>
          <p className="section-sub">The fastest path from broken to working — step-by-step service you can trust.</p>
        </div>
        <div className="hiw__steps">
          {steps.map((step) => (
            <div className="hiw__step" key={step.num}>
              <div className="hiw__step-num">{step.num}</div>
              <div className="hiw__step-icon">{step.icon}</div>
              <h3 className="hiw__step-title">{step.title}</h3>
              <p className="hiw__step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="hiw__guarantee">
          {[['⚡ 24hr','Turnaround','cyan'],['🛡️ 180 Days','Repair Warranty','orange'],['🔒 100%','Data Safe','cyan'],['💰 No Fix','No Charge','orange']].map(([val,lbl,c],i) => (
            <>
              <div className="hiw__guarantee-item" key={val}>
                <span style={{ fontFamily:'Orbitron,monospace', color: c==='cyan' ? 'var(--cyan)' : 'var(--orange)', fontSize:16, fontWeight:900 }}>{val}</span>
                <span>{lbl}</span>
              </div>
              {i < 3 && <div className="hiw__divider" key={`d${i}`} />}
            </>
          ))}
        </div>
      </div>
    </section>
  )
}