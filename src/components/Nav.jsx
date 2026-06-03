import { useState, useEffect } from 'react'
import Logo from '../Logo'
import { Icon } from './shared'

export default function Nav() {
    const [mobile, setMobile] = useState(window.innerWidth < 960)
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    useEffect(() => {
        const onR = () => setMobile(window.innerWidth < 960)
        const onS = () => setScrolled(window.scrollY > 20)
        window.addEventListener('resize', onR)
        window.addEventListener('scroll', onS)
        return () => { window.removeEventListener('resize', onR); window.removeEventListener('scroll', onS) }
    }, [])
    const linkColor = scrolled ? '#5a7a96' : 'rgba(255,255,255,0.85)'
    const links = ['Features', 'Wallets', 'Nodes', 'Blog']
    return (
        <>
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500, height: 68,
                background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(16px)',
                borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.12)',
                padding: '0 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                transition: 'all 0.3s ease',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
                    <Logo compact dark={!scrolled} size={34} />
                    {!mobile && (
                        <div style={{ display: 'flex', gap: 28 }}>
                            {links.map(l => (
                                <a key={l} href={`#${l.toLowerCase()}`} style={{ color: linkColor, fontSize: '0.88rem', fontWeight: 500, transition: 'color 0.15s', fontFamily: "'DM Sans', sans-serif" }}
                                    onMouseEnter={e => e.target.style.color = '#00b4b0'}
                                    onMouseLeave={e => e.target.style.color = linkColor}>{l}</a>
                            ))}
                        </div>
                    )}
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    {!mobile && (
                        <>
                            <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer">
                                <button style={{ background: 'transparent', border: `1.5px solid ${scrolled ? '#00b4b0' : 'rgba(255,255,255,0.5)'}`, color: scrolled ? '#00b4b0' : 'white', padding: '8px 20px', borderRadius: 6, fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: "'DM Sans', sans-serif" }}
                                    onMouseEnter={e => { e.currentTarget.style.background = '#00b4b0'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#00b4b0' }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = scrolled ? '#00b4b0' : 'white'; e.currentTarget.style.borderColor = scrolled ? '#00b4b0' : 'rgba(255,255,255,0.5)' }}>Login</button>
                            </a>
                            <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer">
                                <button style={{ background: '#00b4b0', border: 'none', color: 'white', padding: '8px 20px', borderRadius: 6, fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: "'DM Sans', sans-serif" }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#008f8c'}
                                    onMouseLeave={e => e.currentTarget.style.background = '#00b4b0'}>Create Account</button>
                            </a>
                        </>
                    )}
                    {mobile && (
                        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: scrolled ? '#0d1f2d' : 'white', cursor: 'pointer' }}>
                            <Icon name={open ? 'x' : 'menu'} size={24} color={scrolled ? '#0d1f2d' : 'white'} />
                        </button>
                    )}
                </div>
            </nav>
            {mobile && open && (
                <div style={{ position: 'fixed', top: 68, left: 0, right: 0, zIndex: 499, background: 'white', borderBottom: '1px solid #e8f0f0', padding: '20px 5%', display: 'flex', flexDirection: 'column', gap: 18, fontFamily: "'DM Sans', sans-serif" }}>
                    {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} style={{ color: '#5a7a96', fontSize: '1rem', fontWeight: 500 }} onClick={() => setOpen(false)}>{l}</a>)}
                    <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
                        <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer" style={{ flex: 1 }}>
                            <button style={{ width: '100%', padding: '11px', borderRadius: 6, border: '1.5px solid #00b4b0', background: 'transparent', color: '#00b4b0', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Login</button>
                        </a>
                        <a href="https://app.gwalletnodes.net" target="_blank" rel="noreferrer" style={{ flex: 1 }}>
                            <button style={{ width: '100%', padding: '11px', borderRadius: 6, border: 'none', background: '#00b4b0', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Create Account</button>
                        </a>
                    </div>
                </div>
            )}
        </>
    )
}