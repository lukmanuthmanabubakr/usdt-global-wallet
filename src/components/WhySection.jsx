import { useState, useEffect } from 'react'
import { Icon } from './shared'

export default function WhySection() {
    const [mobile, setMobile] = useState(window.innerWidth < 900)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 900)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const points = [
        { icon:'zap',title:'Instant fee-free transfers within G-Wallet' },
        { icon:'shield',title:'Multi-signature confirmation for each transaction' },
        { icon:'lock',title:'Funds held in cold storage for maximum security' },
        { icon:'globe',title:'Available on Web, Android, and iOS' },
        { icon:'trending',title:'Daily passive income through node ownership' },
        { icon:'layers',title:'GTX token rewards for active participants' },
        { icon:'coin',title:'Supports TRC20/ERC20 USDT standards' },
        { icon:'users',title:'Three-level affiliate and referral program' },
    ]
    return (
        <section style={{ padding: '90px 5%', background: 'white' }}>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#00b4b0', fontWeight: 600, marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
                    <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} /> Why G-Wallet <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} />
                </div>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 800, color: '#0d1f2d', marginBottom: 16 }}>Why USDT Global Wallet?</h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#6b8a9a', fontSize: '1rem', lineHeight: 1.7, maxWidth: 540, margin: '0 auto' }}>A complete platform for sending, storing, earning, and growing — all built on the most trusted stablecoin in the world.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: mobile?'1fr':'repeat(2,1fr)', gap: 16, maxWidth: 860, margin: '0 auto' }}>
                {points.map((p,i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', background: '#f8fffe', border: '1px solid #e0f7f6', borderRadius: 12, transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor='#00b4b0'; e.currentTarget.style.background='#f0fffe' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor='#e0f7f6'; e.currentTarget.style.background='#f8fffe' }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#e0f7f6', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={p.icon} size={18} color="#00b4b0" /></div>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: '#3a5a6a', fontWeight: 500 }}>{p.title}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}