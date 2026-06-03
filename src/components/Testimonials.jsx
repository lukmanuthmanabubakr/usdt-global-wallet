import { useState, useEffect } from 'react'

const Stars = ({ count }) => (
    <div style={{ display: 'flex', gap: 3 }}>
        {[...Array(5)].map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? '#f5a623' : '#e8f0f0'} stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ))}
    </div>
)

export default function Testimonials() {
    const [mobile, setMobile] = useState(window.innerWidth < 768)
    const [current, setCurrent] = useState(0)
    const [animating, setAnimating] = useState(false)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 768)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const reviews = [
        { name: 'Armine Avetisyan', initials: 'AA', color: '#5b8dee', stars: 5, text: 'All features I need are in one app. Easy to buy and exchange. Keep on going ahead guys! Just improve your app and it will become one of the best wallet apps ever!', platform: 'G-Wallet, Android' },
        { name: 'Johnny Wu', initials: 'JW', color: '#00b4b0', stars: 5, text: 'Customer support responded lightning quick and resolved my login issues. Highly recommend this wallet for anyone moving USDT globally.', platform: 'USDT Wallet, Android' },
        { name: 'Meenakshi V', initials: 'MV', color: '#f7931a', stars: 5, text: 'The feature to sync up with any coin is great. The user interface is also cool and smooth. Daily rewards from nodes are a huge bonus.', platform: 'Tether Wallet, Android' },
        { name: 'Carlos Mendez', initials: 'CM', color: '#0d9488', stars: 5, text: 'Transferring USDT internationally used to be painful. With G-Wallet it takes seconds and the fees are almost nothing.', platform: 'G-Wallet, Web' },
        { name: 'Fatima Al-Rashid', initials: 'FA', color: '#8b5cf6', stars: 5, text: 'The node income is real. I bought a starter node and have been receiving daily TRX rewards without lifting a finger. Very impressed.', platform: 'G-Wallet Nodes, Web' },
        { name: 'David Okafor', initials: 'DO', color: '#eb0029', stars: 5, text: 'Clean, fast, and reliable. The referral commissions are generous and pay out instantly in USDT. Best crypto wallet I have used so far.', platform: 'G-Wallet, iOS' },
    ]
    const perPage = mobile ? 1 : 3
    const totalPages = Math.ceil(reviews.length / perPage)
    const go = (dir) => {
        if (animating) return
        setAnimating(true)
        setCurrent(p => (p + dir + totalPages) % totalPages)
        setTimeout(() => setAnimating(false), 350)
    }
    const visible = reviews.slice(current * perPage, current * perPage + perPage)
    return (
        <section style={{ padding: '90px 5%', background: '#f8fffe' }}>
            <div style={{ textAlign: 'center', marginBottom: 52 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#00b4b0', fontWeight: 600, marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
                    <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} /> User Reviews <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} />
                </div>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 800, color: '#0d1f2d', lineHeight: 1.15, letterSpacing: '-0.5px', marginBottom: 16 }}>What Our Customers<br />Are Saying</h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#6b8a9a', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: 560, margin: '0 auto' }}>
                    Since we launched G-Wallet, our user base has grown to over 6,000,000 users globally. We care — that is why they trust us.
                </p>
            </div>
            <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto' }}>
                <button onClick={() => go(-1)} style={{ position: 'absolute', left: mobile ? -8 : -24, top: '50%', transform: 'translateY(-50%)', width: 40, height: 40, borderRadius: '50%', background: 'white', border: '1px solid #e8f0f0', cursor: 'pointer', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#00b4b0'; e.currentTarget.style.background = '#f0fffe' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8f0f0'; e.currentTarget.style.background = 'white' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d1f2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3,1fr)', gap: 20, padding: '4px 0', opacity: animating ? 0 : 1, transition: 'opacity 0.3s ease' }}>
                    {visible.map((r, i) => (
                        <div key={`${current}-${i}`} style={{ background: 'white', border: '1px solid #e8f0f0', borderRadius: 16, padding: '24px', display: 'flex', flexDirection: 'column', gap: 14, transition: 'all 0.25s ease' }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00b4b0'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,180,176,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8f0f0'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{ width: 44, height: 44, borderRadius: '50%', background: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem', fontWeight: 700, fontFamily: "'Sora', sans-serif", flexShrink: 0 }}>{r.initials}</div>
                                <div>
                                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 600, color: '#0d1f2d', marginBottom: 4 }}>{r.name}</div>
                                    <Stars count={r.stars} />
                                </div>
                            </div>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: '#5a7a96', lineHeight: 1.7, margin: 0, flex: 1 }}>{r.text}</p>
                            <div style={{ fontSize: '0.73rem', color: '#00b4b0', fontFamily: "'DM Sans', sans-serif", fontWeight: 500, borderTop: '1px solid #e8f0f0', paddingTop: 12 }}>{r.platform}</div>
                        </div>
                    ))}
                </div>
                <button onClick={() => go(1)} style={{ position: 'absolute', right: mobile ? -8 : -24, top: '50%', transform: 'translateY(-50%)', width: 40, height: 40, borderRadius: '50%', background: 'white', border: '1px solid #e8f0f0', cursor: 'pointer', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#00b4b0'; e.currentTarget.style.background = '#f0fffe' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8f0f0'; e.currentTarget.style.background = 'white' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d1f2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
                {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 22 : 8, height: 8, borderRadius: 4, border: 'none', background: i === current ? '#00b4b0' : '#c8e8e7', cursor: 'pointer', transition: 'all 0.25s ease', padding: 0 }} />
                ))}
            </div>
        </section>
    )
}