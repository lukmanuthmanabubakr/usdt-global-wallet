import { useState, useEffect } from 'react'
import Logo from '../Logo'

export default function Footer() {
    const [mobile, setMobile] = useState(window.innerWidth < 768)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 768)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    return (
        <footer style={{ background: '#0d1f2d', padding: '60px 5% 32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
                <div>
                    <div style={{ marginBottom: 16 }}>
                        <Logo compact dark size={30} />
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.83rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, maxWidth: 260 }}>The present is digital, and the future is G-Wallet. Secure, fast, and borderless USDT transfers for everyone.</p>
                </div>
                {[
                    { title: 'Product', links: ['Wallets', 'Features', 'Node Plans', 'GTX Token'] },
                    { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
                    { title: 'Support', links: ['Help Center', 'Contact', 'Privacy Policy', 'Terms'] },
                ].map((col, i) => (
                    <div key={i}>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.7rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontWeight: 600, marginBottom: 16 }}>{col.title}</div>
                        {col.links.map((link, j) => (
                            <a key={j} href="#" style={{ display: 'block', fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', marginBottom: 10, transition: 'color 0.15s' }}
                                onMouseEnter={e => e.target.style.color = '#00b4b0'}
                                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.55)'}>{link}</a>
                        ))}
                    </div>
                ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)' }}>© 2025 USDT Global Wallet. All rights reserved.</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)' }}>The present is digital, and the future is G-Wallet.</span>
            </div>
        </footer>
    )
}