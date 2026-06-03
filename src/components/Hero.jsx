import { useState, useEffect } from 'react'
import { Icon } from './shared'
import { IPhone } from './shared'
import { AnimatedWave } from './shared'

export default function Hero() {
    const [mobile, setMobile] = useState(window.innerWidth < 900)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 900)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])

    const sparkData = [45, 52, 38, 60, 48, 72, 55, 80, 63, 90, 75, 85, 70, 95, 78]
    const maxV = Math.max(...sparkData), minV = Math.min(...sparkData)
    const points = sparkData.map((v, i) => {
        const x = (i / (sparkData.length - 1)) * 200
        const y = 50 - ((v - minV) / (maxV - minV)) * 40
        return `${x},${y}`
    }).join(' ')

    return (
        <section style={{ background: 'linear-gradient(135deg, #0a4a5a 0%, #00b4b0 60%, #0d9488 100%)', paddingTop: 68, minHeight: '92vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: mobile ? '60px 5% 40px' : '80px 5% 40px', gap: 40, flexWrap: mobile ? 'wrap' : 'nowrap' }}>
                <div style={{ maxWidth: 540, zIndex: 1 }}>
                    <div className="fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: 100, fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500, marginBottom: 24, fontFamily: "'DM Sans', sans-serif" }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#a8f04a' }} />
                        Built for how crypto is actually used
                    </div>
                    <h1 className="fade-up-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: mobile ? '2.4rem' : 'clamp(2.6rem, 5vw, 3.8rem)', fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: 20 }}>
                        The Smarter Way<br />to Send <span style={{ color: '#a8f04a' }}>USDT</span><br />Globally
                    </h1>
                    <p className="fade-up-3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.05rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, marginBottom: 36, fontWeight: 300 }}>
                        Store and manage digital currencies with ease. Fast global transfers, passive node income, and a growing USDT ecosystem — all in one wallet.
                    </p>
                    <div className="fade-up-4" style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                        <input type="email" placeholder="Enter your email address" style={{ flex: 1, minWidth: 200, padding: '13px 18px', borderRadius: 8, border: 'none', fontSize: '0.9rem', background: 'rgba(255,255,255,0.95)', color: '#0d1f2d', outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
                        <button style={{ background: '#a8f04a', border: 'none', color: '#0d2a0a', padding: '13px 28px', borderRadius: 8, fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: "'DM Sans', sans-serif", transition: 'transform 0.15s' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'none'}>Get Started</button>
                    </div>
                    <div className="fade-up-4" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.65)', fontSize: '0.83rem', fontFamily: "'DM Sans', sans-serif" }}>
                        <Icon name="coin" size={16} color="rgba(255,255,255,0.65)" />
                        Get 25 GTX FREE when you sign up today
                    </div>
                </div>

                {!mobile && (
                    <div className="scale-in" style={{ flex: 1, maxWidth: 560, position: 'relative', height: 440, alignSelf: 'flex-end' }}>
                        <div style={{ position: 'absolute', top: '30%', left: '30%', width: 200, height: 200, background: 'rgba(168,240,74,0.12)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />
                        <IPhone className="float-phone-1" style={{ position: 'absolute', left: '10%', bottom: 0, zIndex: 3 }}>
                            <div style={{ background: 'linear-gradient(180deg, #0a3040 0%, #0d2a35 100%)', paddingTop: 40, minHeight: 420 }}>
                                <div style={{ padding: '0 20px 12px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.6rem', fontFamily: "'DM Sans', sans-serif" }}>9:41</span>
                                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.55rem' }}>●●● WiFi ▌</span>
                                </div>
                                <div style={{ margin: '0 12px 12px', background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '14px' }}>
                                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>Total Balance</div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', fontFamily: "'Sora', sans-serif" }}>$12,480<span style={{ fontSize: '0.8rem', color: '#a8f04a' }}>.00</span></div>
                                    <div style={{ fontSize: '0.6rem', color: '#a8f04a', fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>+4.2% this week</div>
                                    <svg width="100%" height="36" viewBox="0 0 200 50" style={{ marginTop: 8 }} preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#a8f04a" stopOpacity="0.4" />
                                                <stop offset="100%" stopColor="#a8f04a" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <polyline points={points + ` 200,50 0,50`} fill="url(#heroGrad)" />
                                        <polyline points={points} fill="none" stroke="#a8f04a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'chartPulse 2s ease-in-out infinite' }} />
                                    </svg>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-around', margin: '0 12px 12px' }}>
                                    {[['send', 'Send'], ['coin', 'Exchange']].map(([ic, lbl]) => (
                                        <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                                            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(0,180,176,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Icon name={ic} size={14} color="#00b4b0" />
                                            </div>
                                            <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif" }}>{lbl}</span>
                                        </div>
                                    ))}
                                </div>
                                {[
                                    { label: 'Node Reward', val: '+$12.40', color: '#a8f04a' },
                                    { label: 'USDT Transfer', val: '-$250.00', color: '#ff6b6b' },
                                    { label: 'GTX Earned', val: '+500 GTX', color: '#00b4b0' },
                                ].map((t, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', fontFamily: "'DM Sans', sans-serif" }}>{t.label}</span>
                                        <span style={{ fontSize: '0.6rem', color: t.color, fontWeight: 700, fontFamily: "'Sora', sans-serif" }}>{t.val}</span>
                                    </div>
                                ))}
                            </div>
                        </IPhone>
                        <IPhone className="float-phone-2" style={{ position: 'absolute', right: '0%', bottom: 20, zIndex: 2, width: 190, opacity: 0.92 }}>
                            <div style={{ background: 'linear-gradient(180deg, #1a3a2a 0%, #0d2520 100%)', paddingTop: 40, minHeight: 380 }}>
                                <div style={{ padding: '0 16px 10px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.58rem', fontFamily: "'DM Sans', sans-serif" }}>9:41</span>
                                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.52rem' }}>●●● WiFi ▌</span>
                                </div>
                                <div style={{ margin: '0 10px 10px', background: 'rgba(0,180,176,0.15)', borderRadius: 14, padding: '12px', border: '1px solid rgba(0,180,176,0.3)' }}>
                                    <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>Node Income Today</div>
                                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#00b4b0', fontFamily: "'Sora', sans-serif" }}>+$18.90</div>
                                    <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Premium Node • Active</div>
                                </div>
                                <div style={{ margin: '0 10px 10px', background: 'rgba(168,240,74,0.1)', borderRadius: 14, padding: '12px', border: '1px solid rgba(168,240,74,0.2)' }}>
                                    <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>Referral Earnings</div>
                                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#a8f04a', fontFamily: "'Sora', sans-serif" }}>$1,012</div>
                                    <div style={{ fontSize: '0.52rem', color: 'rgba(255,255,255,0.4)', fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>3 active referrals</div>
                                </div>
                                <div style={{ margin: '0 10px', background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: '12px' }}>
                                    <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif", marginBottom: 3 }}>GTX Token</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'white', fontFamily: "'Sora', sans-serif" }}>25,000 GTX</div>
                                    <div style={{ fontSize: '0.52rem', color: '#00b4b0', fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Launches Aug 24, 2026</div>
                                </div>
                            </div>
                        </IPhone>
                        <div style={{ position: 'absolute', top: 20, left: '5%', zIndex: 10, background: 'rgba(255,255,255,0.95)', borderRadius: 12, padding: '8px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 28, height: 28, borderRadius: 8, background: '#e0f7f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Icon name="globe" size={14} color="#00b4b0" />
                            </div>
                            <div>
                                <div style={{ fontSize: '0.6rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>Global Users</div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0d1f2d', fontFamily: "'Sora', sans-serif" }}>6M+</div>
                            </div>
                        </div>
                        <div style={{ position: 'absolute', top: 80, right: '2%', zIndex: 10, background: 'rgba(10,74,90,0.95)', borderRadius: 12, padding: '8px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(168,240,74,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Icon name="trending" size={14} color="#a8f04a" />
                            </div>
                            <div>
                                <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', fontFamily: "'DM Sans', sans-serif" }}>Daily Volume</div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'white', fontFamily: "'Sora', sans-serif" }}>$8.5T</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <AnimatedWave bg="transparent" fill="#ffffff" />
        </section>
    )
}