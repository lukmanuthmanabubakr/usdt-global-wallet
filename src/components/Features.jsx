import { useState, useEffect } from 'react'
import { Icon } from './shared'

export default function Features() {
    const [mobile, setMobile] = useState(window.innerWidth < 768)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 768)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const features = [
        { icon: 'zap', title: 'Instant USDT Transfers', body: 'Send Tether globally in seconds without needing ETH or TRX for gas. Fees are paid directly in USDT.' },
        { icon: 'shield', title: 'Bank-Grade Security', body: 'Multi-layer encryption, two-factor authentication, and cold storage protection for your assets.' },
        { icon: 'globe', title: 'Cross-Border Payments', body: 'Send money internationally without banking intermediaries. Fast, low-cost, borderless transactions.' },
        { icon: 'trending', title: 'Node Passive Income', body: 'Purchase G-Wallet Nodes and earn daily rewards from transaction fees via NFT smart contracts.' },
        { icon: 'layers', title: 'GTX Token Ecosystem', body: 'Earn GTX tokens through participation. Redeemable for nodes and features from August 2026.' },
        { icon: 'lock', title: 'Non-Custodial Control', body: 'You hold your keys. Your funds are always under your full control with no third-party risk.' },
    ]
    return (
        <section style={{ padding: '90px 5%', background: 'white' }} id="features">
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#00b4b0', fontWeight: 600, marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
                    <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} /> Platform Features <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} />
                </div>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 800, color: '#0d1f2d', lineHeight: 1.15, letterSpacing: '-0.5px', marginBottom: 16 }}>Everything You Need<br />in One Wallet</h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#6b8a9a', fontSize: '1rem', lineHeight: 1.7, maxWidth: 500, margin: '0 auto' }}>Built for how crypto is actually used — fast transfers, passive income, and a growing ecosystem.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)', gap: 20 }}>
                {features.map((f, i) => (
                    <div key={i} style={{ background: 'white', border: '1px solid #e8f0f0', borderRadius: 14, padding: '28px 24px', transition: 'all 0.25s ease', cursor: 'default' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor='#00b4b0'; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 40px rgba(0,180,176,0.12)' }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor='#e8f0f0'; e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none' }}>
                        <div style={{ width: 48, height: 48, borderRadius: 12, background: '#e0f7f6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}><Icon name={f.icon} size={22} color="#00b4b0" /></div>
                        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#0d1f2d', marginBottom: 10 }}>{f.title}</div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#6b8a9a', lineHeight: 1.65 }}>{f.body}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}