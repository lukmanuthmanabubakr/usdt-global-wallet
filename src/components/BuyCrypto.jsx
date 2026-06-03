import { useState, useEffect } from 'react'
import { Icon } from './shared'

export default function BuyCrypto() {
    const [mobile, setMobile] = useState(window.innerWidth < 900)
    const [sendAmount, setSendAmount] = useState('')
    const [sendCurrency, setSendCurrency] = useState({ code: 'USD', name: 'US Dollar', symbol: '$' })
    const [getCurrency, setGetCurrency] = useState({ code: 'USDT', name: 'Tether', symbol: '₮' })
    const [showSendDropdown, setShowSendDropdown] = useState(false)
    const [showGetDropdown, setShowGetDropdown] = useState(false)
    const [searchSend, setSearchSend] = useState('')
    const [searchGet, setSearchGet] = useState('')
    const [activeStep, setActiveStep] = useState(0)
    useEffect(() => {
        const h = () => setMobile(window.innerWidth < 900)
        window.addEventListener('resize', h)
        return () => window.removeEventListener('resize', h)
    }, [])
    const fiatCurrencies = [
        { code: 'USD', name: 'US Dollar', symbol: '$' },
        { code: 'EUR', name: 'Euro', symbol: '€' },
        { code: 'GBP', name: 'Pound Sterling', symbol: '£' },
        { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
        { code: 'NGN', name: 'Nigerian Naira', symbol: '₦' },
        { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
        { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
        { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
    ]
    const cryptoCurrencies = [
        { code: 'USDT', name: 'Tether', symbol: '₮' },
        { code: 'BTC', name: 'Bitcoin', symbol: '₿' },
        { code: 'ETH', name: 'Ethereum', symbol: 'Ξ' },
        { code: 'TRX', name: 'Tron', symbol: 'T' },
        { code: 'BNB', name: 'BNB', symbol: 'B' },
        { code: 'GTX', name: 'GTX Token', symbol: 'G' },
    ]
    const rates = { USD: 1, EUR: 1.08, GBP: 1.27, AED: 0.27, NGN: 0.00065, CAD: 0.74, AUD: 0.65, CHF: 1.12 }
    const cryptoRates = { USDT: 1, BTC: 97000, ETH: 3200, TRX: 0.12, BNB: 600, GTX: 0.002 }
    const computeGet = () => {
        const usd = parseFloat(sendAmount || 0) * (rates[sendCurrency.code] || 1)
        const crypto = usd / (cryptoRates[getCurrency.code] || 1)
        if (!usd || isNaN(crypto)) return '—'
        return crypto < 0.001 ? crypto.toExponential(4) : crypto.toFixed(4)
    }
    const hasAmount = parseFloat(sendAmount) > 0
    const filteredSend = fiatCurrencies.filter(c => c.name.toLowerCase().includes(searchSend.toLowerCase()) || c.code.toLowerCase().includes(searchSend.toLowerCase()))
    const filteredGet = cryptoCurrencies.filter(c => c.name.toLowerCase().includes(searchGet.toLowerCase()) || c.code.toLowerCase().includes(searchGet.toLowerCase()))
    const steps = [
        { num: 1, title: 'Choose currency', desc: null },
        { num: 2, title: 'Enter the sum in USD or EUR', desc: "You may be asked to provide some information about yourself — that is our payment provider's requirement." },
        { num: 3, title: 'Fill in cryptocurrency address', desc: null },
        { num: 4, title: 'You got your crypto on your balance!', desc: null },
    ]
    const supportedCoins = [
        { color: '#f7931a', letter: '₿' },
        { color: '#627eea', letter: 'Ξ' },
        { color: '#eb0029', letter: 'T' },
        { color: '#aaa', letter: 'Ł' },
        { color: '#00aae4', letter: 'X' },
    ]
    const DropdownList = ({ items, selected, onSelect, search, setSearch, keyField = 'code', gradient = false }) => (
        <div style={{ position: 'absolute', top: '100%', right: 0, zIndex: 100, width: 240, background: 'white', border: '1px solid #e8f0f0', borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.12)', overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid #e8f0f0', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="search" size={14} color="#6b8a9a" />
                <input autoFocus placeholder="Type a currency or ticker" value={search} onChange={e => setSearch(e.target.value)}
                    style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.82rem', color: '#0d1f2d', fontFamily: "'DM Sans', sans-serif", background: 'transparent' }} />
            </div>
            <div style={{ maxHeight: 220, overflowY: 'auto' }}>
                {items.map((c, i) => (
                    <div key={i} onClick={() => onSelect(c)}
                        style={{ padding: '11px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, background: selected.code === c.code ? '#f0fffe' : 'white' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f8fffe'}
                        onMouseLeave={e => e.currentTarget.style.background = selected.code === c.code ? '#f0fffe' : 'white'}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: gradient ? 'linear-gradient(135deg,#00b4b0,#0a4a5a)' : '#00b4b0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.78rem', fontWeight: 700, fontFamily: "'Sora', sans-serif", flexShrink: 0 }}>{c.symbol}</div>
                        <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0d1f2d', fontFamily: "'DM Sans', sans-serif" }}>{c.name}</div>
                            <div style={{ fontSize: '0.72rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>{c.code}</div>
                        </div>
                        {selected.code === c.code && <div style={{ marginLeft: 'auto' }}><Icon name="check" size={16} color="#00b4b0" /></div>}
                    </div>
                ))}
            </div>
        </div>
    )
    return (
        <section style={{ padding: '90px 5%', background: 'white' }}>
            <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: mobile ? 40 : 80, alignItems: 'center', maxWidth: 1160, margin: '0 auto' }}>
                <div>
                    <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: 'clamp(1.7rem,3vw,2.3rem)', fontWeight: 800, color: '#0d1f2d', lineHeight: 1.15, marginBottom: 16, letterSpacing: '-0.4px' }}>
                        Buy cryptocurrency with a<br />credit card on G-Wallet
                    </h2>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.92rem', color: '#6b8a9a', lineHeight: 1.7, marginBottom: 36 }}>
                        Get your cryptocoins in your wallet without any risks and p2p negotiations. Buying cryptocurrency is easy and instant:
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 36 }}>
                        {steps.map((s, i) => (
                            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', cursor: 'pointer', opacity: activeStep === i ? 1 : 0.65, transition: 'opacity 0.2s' }} onClick={() => setActiveStep(i)}>
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: activeStep === i ? '#00b4b0' : '#e0f7f6', color: activeStep === i ? 'white' : '#00b4b0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', fontWeight: 800, flexShrink: 0, fontFamily: "'Sora', sans-serif", transition: 'all 0.2s' }}>{s.num}</div>
                                <div>
                                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem', fontWeight: 600, color: '#0d1f2d', marginBottom: s.desc ? 4 : 0 }}>{s.title}</div>
                                    {s.desc && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: '#6b8a9a', lineHeight: 1.55 }}>{s.desc}</div>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: '#6b8a9a', fontWeight: 500 }}>We also support:</span>
                        {supportedCoins.map((c, i) => (
                            <div key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.82rem', fontWeight: 800, fontFamily: "'Sora', sans-serif", boxShadow: `0 2px 8px ${c.color}55` }}>{c.letter}</div>
                        ))}
                    </div>
                </div>
                <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 48px rgba(0,0,0,0.12)', border: '1px solid #e8f0f0' }}>
                    <div style={{ background: 'linear-gradient(135deg,#1a6a80 0%,#00b4b0 100%)', display: 'flex' }}>
                        {['Quotation', 'Payment', 'Finish'].map((tab, i) => (
                            <div key={tab} style={{ flex: 1, padding: '16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: i === 0 ? 'rgba(255,255,255,0.18)' : 'transparent', borderBottom: i === 0 ? '2px solid rgba(255,255,255,0.8)' : '2px solid transparent', cursor: 'pointer' }}>
                                <Icon name={['coin', 'creditCard', 'send'][i]} size={14} color="rgba(255,255,255,0.9)" />
                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', fontWeight: 600, color: i === 0 ? 'white' : 'rgba(255,255,255,0.65)' }}>{tab}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ background: 'white', padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <span style={{ fontFamily: "'Sora', sans-serif", fontSize: '1rem', fontWeight: 700, color: '#0d1f2d' }}>Exchange Crypto</span>
                            <div style={{ width: 34, height: 34, borderRadius: 8, background: 'linear-gradient(135deg,#00b4b0,#0a4a5a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Icon name="zap" size={16} color="white" />
                            </div>
                        </div>
                        {/* You send */}
                        <div style={{ marginBottom: 12 }}>
                            <div style={{ border: '1px solid #e8f0f0', borderRadius: 10, display: 'flex', alignItems: 'stretch', overflow: 'visible' }}>
                                <div style={{ flex: 1, padding: '14px 16px', borderRight: '1px solid #e8f0f0', minWidth: 0 }}>
                                    <div style={{ fontSize: '0.7rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>You send</div>
                                    <input type="number" value={sendAmount} onChange={e => setSendAmount(e.target.value)} placeholder="0"
                                        style={{ border: 'none', outline: 'none', width: '100%', fontSize: '1.15rem', fontWeight: 700, color: '#0d1f2d', background: 'transparent', fontFamily: "'Sora', sans-serif" }} />
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <button onClick={() => { setShowSendDropdown(!showSendDropdown); setShowGetDropdown(false) }}
                                        style={{ height: '100%', padding: '0 16px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#e0f7f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#00b4b0', fontFamily: "'Sora', sans-serif" }}>{sendCurrency.symbol}</div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontSize: '0.65rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>Currency</div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0d1f2d', fontFamily: "'Sora', sans-serif" }}>{sendCurrency.code}</div>
                                        </div>
                                        <Icon name="chevronDown" size={14} color="#6b8a9a" />
                                    </button>
                                    {showSendDropdown && <DropdownList items={filteredSend} selected={sendCurrency} onSelect={c => { setSendCurrency(c); setShowSendDropdown(false); setSearchSend('') }} search={searchSend} setSearch={setSearchSend} />}
                                </div>
                            </div>
                        </div>
                        {/* You get */}
                        <div style={{ marginBottom: 20 }}>
                            <div style={{ border: '1px solid #e8f0f0', borderRadius: 10, display: 'flex', alignItems: 'stretch', overflow: 'visible' }}>
                                <div style={{ flex: 1, padding: '14px 16px', borderRight: '1px solid #e8f0f0', minWidth: 0 }}>
                                    <div style={{ fontSize: '0.7rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>You get</div>
                                    <div style={{ fontSize: '1.15rem', fontWeight: 700, color: hasAmount ? '#00b4b0' : '#c8d8e0', fontFamily: "'Sora', sans-serif" }}>{computeGet()}</div>
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <button onClick={() => { setShowGetDropdown(!showGetDropdown); setShowSendDropdown(false) }}
                                        style={{ height: '100%', padding: '0 16px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#e0f7f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#00b4b0', fontFamily: "'Sora', sans-serif" }}>{getCurrency.symbol}</div>
                                        <div style={{ textAlign: 'left' }}>
                                            <div style={{ fontSize: '0.65rem', color: '#6b8a9a', fontFamily: "'DM Sans', sans-serif" }}>Crypto</div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0d1f2d', fontFamily: "'Sora', sans-serif" }}>{getCurrency.code}</div>
                                        </div>
                                        <Icon name="chevronDown" size={14} color="#6b8a9a" />
                                    </button>
                                    {showGetDropdown && <DropdownList items={filteredGet} selected={getCurrency} onSelect={c => { setGetCurrency(c); setShowGetDropdown(false); setSearchGet('') }} search={searchGet} setSearch={setSearchGet} gradient />}
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
                            <input type="checkbox" id="terms" style={{ accentColor: '#00b4b0', width: 15, height: 15, cursor: 'pointer' }} />
                            <label htmlFor="terms" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', color: '#6b8a9a', cursor: 'pointer' }}>
                                I agree with <span style={{ color: '#00b4b0', textDecoration: 'underline' }}>Terms of Use</span> and <span style={{ color: '#00b4b0', textDecoration: 'underline' }}>Privacy Policy</span>
                            </label>
                        </div>
                        <button disabled={!hasAmount} style={{ width: '100%', padding: '14px', background: hasAmount ? 'linear-gradient(135deg,#b8f05a,#a8f04a)' : '#e8f0f0', border: 'none', borderRadius: 10, fontSize: '0.95rem', fontWeight: 700, color: hasAmount ? '#0d2a0a' : '#aac0c8', cursor: hasAmount ? 'pointer' : 'not-allowed', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s', filter: hasAmount ? 'none' : 'blur(0.5px)', opacity: hasAmount ? 1 : 0.5 }}
                            onMouseEnter={e => { if (hasAmount) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(168,240,74,0.4)' } }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                            {hasAmount ? `Buy ${getCurrency.code}` : 'Enter an amount to continue'}
                        </button>
                        <div style={{ textAlign: 'center', marginTop: 14 }}>
                            <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', color: '#00b4b0', textDecoration: 'underline' }}>
                                Buy cryptocurrency in your wallet
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}