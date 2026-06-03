import { useState, useEffect } from 'react'

export default function Stats() {
    const [mobile, setMobile] = useState(window.innerWidth < 600)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 600)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const stats = [
        { val: '$8.5T', label: 'Stablecoin Volume' },
        { val: '1.1B+', label: 'Transactions' },
        { val: '0.20%', label: 'Transaction Fee' },
        { val: '5', label: 'Node Tiers' },
    ]
    return (
        <section style={{ padding: '40px 5% 80px', background: 'white' }}>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${mobile ? 2 : 4}, 1fr)`, border: '1px solid #e8f0f0', borderRadius: 14, overflow: 'hidden', gap: 1, background: '#e8f0f0' }}>
                {stats.map((s, i) => (
                    <div key={i} style={{ background: 'white', padding: '36px 20px', textAlign: 'center' }}>
                        <div style={{ fontFamily: "'Sora', sans-serif", fontSize: '2.2rem', fontWeight: 800, color: '#00b4b0', lineHeight: 1, marginBottom: 8 }}>{s.val}</div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: '#6b8a9a', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 500 }}>{s.label}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}