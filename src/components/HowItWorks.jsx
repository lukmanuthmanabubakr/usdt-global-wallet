import { useState, useEffect } from 'react'
import { Icon } from './shared'

export default function HowItWorks() {
    const [mobile, setMobile] = useState(window.innerWidth < 900)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 900)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const steps = [
        { title: 'Create Your Account', body: 'Sign up with your email in under 2 minutes. No complex verification to get started.' },
        { title: 'Set Up Your Wallet', body: 'Your USDT wallet is ready instantly. Deposit funds and start transacting.' },
        { title: 'Send & Receive USDT', body: 'Transfer to anyone globally. No ETH or TRX needed for fees — just USDT.' },
        { title: 'Earn Daily Rewards', body: 'Buy a node and start earning passive income from wallet fees every day.' },
    ]
    const checklist = ['Send USDT to any wallet globally','Earn daily passive income from nodes','Refer others and earn commissions','Buy GTX tokens at pre-sale price','Withdraw earnings anytime']
    return (
        <section style={{ padding: '90px 5%', background: '#f8fffe' }} id="wallets">
            <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 60, alignItems: 'center' }}>
                <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: '#00b4b0', fontWeight: 600, marginBottom: 14, fontFamily: "'DM Sans', sans-serif" }}>
                        <div style={{ width: 20, height: 2, background: '#00b4b0', borderRadius: 2 }} /> How It Works
                    </div>
                    <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.8rem,3vw,2.4rem)', fontWeight: 800, color: '#0d1f2d', lineHeight: 1.15, marginBottom: 16 }}>Get Started in<br />Under 5 Minutes</h2>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#6b8a9a', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 32 }}>No technical knowledge required. Create an account and start sending USDT globally right away.</p>
                    <div style={{ marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {checklist.map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#e0f7f6', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={12} color="#00b4b0" /></div>
                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', color: '#3a5a6a' }}>{item}</span>
                            </div>
                        ))}
                    </div>
                    <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer">
                        <button style={{ background: '#00b4b0', border: 'none', color: 'white', padding: '13px 28px', borderRadius: 8, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.background='#008f8c'; e.currentTarget.style.transform='translateY(-1px)' }}
                            onMouseLeave={e => { e.currentTarget.style.background='#00b4b0'; e.currentTarget.style.transform='none' }}>
                            Create Free Account <Icon name="arrow" size={16} color="white" />
                        </button>
                    </a>
                </div>
                <div style={{ background: 'linear-gradient(135deg,#e0f7f6,#f0fffe)', border: '1px solid #c8eeec', borderRadius: 16, padding: '36px 32px' }}>
                    {steps.map((s, i) => (
                        <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: i<steps.length-1?28:0, paddingBottom: i<steps.length-1?28:0, borderBottom: i<steps.length-1?'1px solid #c8eeec':'none' }}>
                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#00b4b0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', fontWeight: 800, flexShrink: 0, fontFamily: "'Sora', sans-serif" }}>{i+1}</div>
                            <div>
                                <div style={{ fontFamily: "'Sora', sans-serif", fontSize: '0.92rem', fontWeight: 700, marginBottom: 5, color: '#0d1f2d' }}>{s.title}</div>
                                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.83rem', color: '#5a7a96', lineHeight: 1.6 }}>{s.body}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}