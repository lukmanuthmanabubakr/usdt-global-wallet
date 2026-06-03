export default function TrustStrip() {
    const logos = ['CoinTelegraph','Tron','HackerNoon','NewsBTC','Binance','CoinSpeaker']
    return (
        <section style={{ padding: '48px 5%', background: '#f8fffe', borderBottom: '1px solid #e8f0f0' }}>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#6b8a9a', marginBottom: 28, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Trusted and featured by</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap', alignItems: 'center' }}>
                {logos.map(l => (
                    <span key={l} style={{ fontSize: '0.95rem', fontWeight: 700, color: '#b0c4cc', fontFamily: "'Sora', sans-serif", letterSpacing: '-0.3px', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = '#00b4b0'}
                        onMouseLeave={e => e.target.style.color = '#b0c4cc'}>{l}</span>
                ))}
            </div>
        </section>
    )
}