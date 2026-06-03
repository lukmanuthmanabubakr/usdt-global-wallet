export default function Loader({ done }) {
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'linear-gradient(135deg, #0a4a5a 0%, #00b4b0 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            transition: 'opacity 0.6s ease, visibility 0.6s ease',
            opacity: done ? 0 : 1, visibility: done ? 'hidden' : 'visible',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: '1.4rem', color: 'white' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 900, color: 'white' }}>G</div>
                USDT Global Wallet
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
                {[0,1,2].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.6)', animation: `pulse 1.2s ease-in-out ${i*0.2}s infinite` }} />
                ))}
            </div>
        </div>
    )
}