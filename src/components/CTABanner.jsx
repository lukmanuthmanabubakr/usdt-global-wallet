import { AnimatedWaveDark } from './shared'

export default function CTABanner() {
    return (
        <>
            <AnimatedWaveDark bg="white" fill="#0a4a5a" />
            <section style={{ background: 'linear-gradient(135deg,#0a4a5a,#00b4b0)', padding: '80px 5%', textAlign: 'center' }}>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 800, color: 'white', marginBottom: 16, letterSpacing: '-0.5px' }}>Join the Future<br />of Digital Payments</h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.72)', fontSize: '1rem', maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.7 }}>The USDT Global Wallet is revolutionising how people transfer digital dollars. Get started today and earn 25 GTX tokens free.</p>
                <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer">
                        <button style={{ background: '#a8f04a', border: 'none', color: '#0d2a0a', padding: '14px 36px', borderRadius: 8, fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.opacity='0.9'; e.currentTarget.style.transform='translateY(-1px)' }}
                            onMouseLeave={e => { e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='none' }}>Create Free Account</button>
                    </a>
                    <a href="https://gwallet-nodes.vercel.app" target="_blank" rel="noreferrer">
                        <button style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.45)', color: 'white', padding: '14px 32px', borderRadius: 8, fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.9)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.45)'}>View Node Plans</button>
                    </a>
                </div>
            </section>
            <div style={{ lineHeight: 0, background: '#0d1f2d' }}>
                <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', transform: 'scaleY(-1)' }} preserveAspectRatio="none">
                    <path className="wave-path-1" fill="#0d1f2d" fillOpacity="0.35" d="M0,60 C180,110 360,20 540,70 C720,120 900,15 1080,65 C1260,115 1380,40 1440,55 L1440,100 L0,100 Z" />
                    <path className="wave-path-2" fill="#0d1f2d" fillOpacity="0.6" d="M0,70 C200,30 400,100 600,65 C800,30 1000,90 1200,55 C1310,35 1390,75 1440,62 L1440,100 L0,100 Z" />
                    <path className="wave-path-3" fill="#0d1f2d" d="M0,82 C150,52 320,105 520,78 C720,50 900,98 1100,70 C1260,48 1370,88 1440,76 L1440,100 L0,100 Z" />
                </svg>
            </div>
        </>
    )
}