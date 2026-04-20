import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Brands from './components/Brands'
import Testimonials from './components/Testimonials'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'

function Page({ children }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,255,0.012) 2px, rgba(0,229,255,0.012) 4px)'
      }} />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Page><Hero /></Page>} />
      <Route path="/services" element={<Page><Services /></Page>} />
      <Route path="/how-it-works" element={<Page><HowItWorks /></Page>} />
      <Route path="/brands" element={<Page><Brands /></Page>} />
      <Route path="/reviews" element={<Page><Testimonials /></Page>} />
      <Route path="/book-repair" element={<Page><BookingForm /></Page>} />
      <Route path="*" element={<Page><Hero /></Page>} />
    </Routes>
  )
}