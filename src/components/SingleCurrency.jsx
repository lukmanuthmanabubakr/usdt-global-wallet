import { useState, useEffect } from 'react'
import { Icon } from './shared'
import { IPhone } from './shared'

export default function SingleCurrency() {
    const [mobile, setMobile] = useState(window.innerWidth < 900)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 900)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const checklist = [
        'Use it on all major mobile platforms: iOS and Android.',
        'Make fee-free transactions within the G-Wallet eco-system.',
        'Top up your balance with any cryptocurrency. We will exchange it for you.',
        'Track the exchange rate of your crypto with real-time price charts.',
        'Buy cryptocurrency with a credit or debit card (available on BTC, ETH, TRX, and other wallets).',
    ]
    const sparkline = 'M0,70 C20,65 35,80 55,60 C70,45 80,72 100,58 C115,47 125,68 145,50 C160,35 172,55 190,42 C205,30 215,50 235,38 C250,27 262,45 280,32 C292,22 300,38 320,28'
    return (
        <section style={{ padding: '90px 5%', background: 'white' }} id="wallets-single">
            <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: mobile ? 48 : 80, alignItems: 'center', maxWidth: 1100, margin: '0 auto' }}>
                <div>
                    <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.7rem,3vw,2.3rem)', fontWeight: 800, color: '#0d1f2d', lineHeight: 1.15, letterSpacing: '-0.4px', marginBottom: 16 }}>
                        Bitcoin, Ethereum, Zcash<br />wallets and many more
                    </h2>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.92rem', color: '#6b8a9a', lineHeight: 1.75, marginBottom: 32 }}>
                        Not a fan of complex multi-currency products? Try any of our single-currency apps for an authentic mobile experience.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 36 }}>
                        {checklist.map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                                <div style={{ width: 22, height: 22, borderRadius: '50%', border: '2px solid #00b4b0', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                                    <Icon name="check" size={11} color="#00b4b0" />
                                </div>
                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: '#3a5a6a', lineHeight: 1.65 }}>{item}</span>
                            </div>
                        ))}
                    </div>
                    <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer">
                        <button style={{ background: 'transparent', border: '1.5px solid #00b4b0', color: '#00b4b0', padding: '11px 28px', borderRadius: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#00b4b0'; e.currentTarget.style.color = 'white' }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#00b4b0' }}>
                            Choose your wallet
                        </button>
                    </a>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: mobile ? 16 : 24, position: 'relative', minHeight: 480 }}>
                    <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 260, height: 260, background: 'radial-gradient(circle, rgba(0,180,176,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                    <IPhone className="float-phone-1" style={{ zIndex: 2 }}>
                        <div style={{ background: 'white', minHeight: 460 }}>
                            <div style={{ background: '#0d2a35', padding: '40px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.62rem', fontFamily: "'DM Sans', sans-serif" }}>9:41</span>
                                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.55rem' }}>WiFi ▌</span>
                            </div>
                            <div style={{ background: '#f8fffe', padding: '10px 16px 8px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid #e8f0f0' }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00b4b0" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
                                <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: '0.82rem', color: '#0d1f2d' }}>Rates</span>
                            </div>
                            <div style={{ padding: '12px 16px', borderBottom: '1px solid #e8f0f0' }}>
                                <div style={{ fontSize: '0.6rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>Current ETH Price</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <span style={{ fontSize: '0.6rem', color: '#6b8a9a', marginRight: 4, fontFamily: "'DM Sans', sans-serif" }}>USD</span>
                                        <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0d1f2d', fontFamily: "'Sora', sans-serif" }}>3,207.58</span>
                                    </div>
                                    <div style={{ background: '#e6f9f5', borderRadius: 4, padding: '2px 6px', fontSize: '0.6rem', color: '#00b4b0', fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>+2.4%</div>
                                </div>
                            </div>
                            <div style={{ padding: '8px 16px 4px' }}><span style={{ fontSize: '0.6rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>Statistics ETH</span></div>
                            <div style={{ padding: '0 16px 6px', display: 'flex', gap: 8 }}>
                                {['Day', 'Week', 'Month'].map((t, i) => (
                                    <div key={t} style={{ padding: '3px 10px', borderRadius: 4, background: i === 1 ? '#e0f7f6' : 'transparent', fontSize: '0.6rem', fontWeight: i === 1 ? 600 : 400, color: i === 1 ? '#00b4b0' : '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>{t}</div>
                                ))}
                            </div>
                            <div style={{ padding: '0 16px 8px', display: 'flex', gap: 16 }}>
                                <div>
                                    <div style={{ fontSize: '0.55rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>▲ High $3,218.10</div>
                                    <div style={{ fontSize: '0.55rem', color: '#eb0029', fontFamily: "'DM Sans', sans-serif" }}>▼ Low $3,063.90</div>
                                </div>
                                <div style={{ fontSize: '0.55rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>-0.06 USD (2.39%)<br />Volatility</div>
                            </div>
                            <div style={{ padding: '0 16px 12px', height: 90 }}>
                                <svg width="100%" height="100%" viewBox="0 0 320 90" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGrad1" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#00b4b0" stopOpacity="0.3" />
                                            <stop offset="100%" stopColor="#00b4b0" stopOpacity="0.02" />
                                        </linearGradient>
                                    </defs>
                                    <path d={sparkline + ' L320,90 L0,90 Z'} fill="url(#chartGrad1)" />
                                    <path d={sparkline} fill="none" stroke="#00b4b0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    {['10:40 PM', '20:00 PM', '05:00 AM'].map((l, i) => (
                                        <text key={i} x={i === 0 ? 4 : i === 1 ? 148 : 270} y="88" fontSize="7" fill="#9ab5c4" fontFamily="DM Sans,sans-serif">{l}</text>
                                    ))}
                                </svg>
                            </div>
                        </div>
                    </IPhone>
                    <IPhone className="float-phone-2" style={{ zIndex: 1, marginBottom: -30, opacity: 0.9, display: mobile ? 'none' : 'block' }}>
                        <div style={{ background: 'linear-gradient(180deg,#0a3040 0%,#0d2a35 100%)', minHeight: 460 }}>
                            <div style={{ padding: '40px 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.62rem', fontFamily: "'DM Sans', sans-serif" }}>9:41</span>
                                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.55rem' }}>WiFi ▌</span>
                            </div>
                            <div style={{ margin: '0 12px 12px', background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '14px' }}>
                                <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>BTC Wallet</div>
                                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'white', fontFamily: "'Sora', sans-serif" }}>0.4821 <span style={{ fontSize: '0.7rem', color: '#f7931a' }}>BTC</span></div>
                                <div style={{ fontSize: '0.6rem', color: '#a8f04a', fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>≈ $46,840.00 USD</div>
                            </div>
                            {[
                                { label: 'Received', val: '+0.05 BTC', color: '#a8f04a', time: '2h ago' },
                                { label: 'Sent', val: '-0.01 BTC', color: '#ff6b6b', time: '5h ago' },
                                { label: 'Exchange', val: '+120 USDT', color: '#00b4b0', time: '1d ago' },
                            ].map((t, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div>
                                        <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif" }}>{t.label}</div>
                                        <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', fontFamily: "'DM Sans', sans-serif" }}>{t.time}</div>
                                    </div>
                                    <span style={{ fontSize: '0.65rem', color: t.color, fontWeight: 700, fontFamily: "'Sora', sans-serif" }}>{t.val}</span>
                                </div>
                            ))}
                            <div style={{ margin: '12px', background: 'rgba(0,180,176,0.15)', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(0,180,176,0.25)' }}>
                                <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>Real-time BTC/USD</div>
                                <svg width="100%" height="36" viewBox="0 0 180 36" preserveAspectRatio="none">
                                    <polyline points="0,28 18,22 36,26 54,18 72,20 90,14 108,16 126,10 144,12 162,6 180,8" fill="none" stroke="#f7931a" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                    </IPhone>
                </div>
            </div>
        </section>
    )
}