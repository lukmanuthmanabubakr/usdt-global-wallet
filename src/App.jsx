import { useState, useEffect } from 'react'
import "./globalStyles.js"
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Stats from './components/Stats'
import BuyCrypto from './components/BuyCrypto'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import SingleCurrency from './components/SingleCurrency'
import WhySection from './components/WhySection'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'

export default function App() {
    const [loaded, setLoaded] = useState(false)
    useEffect(() => {
        const t = setTimeout(() => setLoaded(true), 1800)
        return () => clearTimeout(t)
    }, [])
    return (
        <>
            <Loader done={loaded} />
            <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer"
                style={{ position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)', zIndex: 900, textDecoration: 'none' }}>
                <button style={{
                    background: 'linear-gradient(135deg,#0a4a5a 0%,#0d6e6a 100%)',
                    border: 'none', color: 'white', padding: '13px 32px', borderRadius: 50,
                    fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: 12,
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: '0 6px 28px rgba(10,74,90,0.45)',
                    transition: 'transform 0.15s, box-shadow 0.15s',
                    whiteSpace: 'nowrap',
                }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 36px rgba(10,74,90,0.55)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(10,74,90,0.45)' }}>
                    <div style={{ width: 26, height: 26, borderRadius: 7, background: '#00b4b0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 900, fontFamily: "'Sora', sans-serif" }}>G</div>
                    <span>Web</span>
                    <span style={{ opacity: 0.45, fontSize: '0.75rem' }}>|</span>
                    <span>Android</span>
                </button>
            </a>
            <Nav />
            <Hero />
            <TrustStrip />
            <Stats />
            <BuyCrypto />
            <HowItWorks />
            <Features />
            <Testimonials />
            <SingleCurrency />
            <WhySection />
            <CTABanner />
            <Footer />
        </>
    )
}