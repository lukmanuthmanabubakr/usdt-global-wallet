import { useState, useEffect } from 'react'

export const Icon = ({ name, size = 22, color = 'currentColor' }) => {
    const icons = {
        send: <><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>,
        shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
        globe: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>,
        zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>,
        layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
        trending: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>,
        lock: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></>,
        check: <><polyline points="20 6 9 17 4 12" /></>,
        arrow: <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>,
        menu: <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>,
        x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
        coin: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
        users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>,
        node: <><circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></>,
        search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
        chevronDown: <><polyline points="6 9 12 15 18 9" /></>,
        creditCard: <><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></>,
    }
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
            stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {icons[name]}
        </svg>
    )
}

export const AnimatedWave = ({ bg = 'transparent', fill = '#ffffff' }) => (
    <div style={{ lineHeight: 0, background: bg, overflow: 'hidden' }}>
        <svg viewBox="0 0 1440 130" xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%' }} preserveAspectRatio="none">
            <path className="wave-path-1" fill={fill} fillOpacity="0.3"
                d="M0,60 C180,110 360,20 540,70 C720,120 900,15 1080,65 C1260,115 1380,40 1440,55 L1440,130 L0,130 Z" />
            <path className="wave-path-2" fill={fill} fillOpacity="0.55"
                d="M0,80 C200,30 400,120 600,75 C800,30 1000,105 1200,60 C1310,38 1390,85 1440,70 L1440,130 L0,130 Z" />
            <path className="wave-path-3" fill={fill}
                d="M0,100 C150,60 320,125 520,90 C720,55 900,115 1100,78 C1260,50 1370,102 1440,88 L1440,130 L0,130 Z" />
        </svg>
    </div>
)

export const AnimatedWaveDark = ({ bg = 'white', fill = '#0a4a5a' }) => (
    <div style={{ lineHeight: 0, background: bg, overflow: 'hidden' }}>
        <svg viewBox="0 0 1440 130" xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block', width: '100%' }} preserveAspectRatio="none">
            <path className="wave-path-1" fill={fill} fillOpacity="0.3"
                d="M0,60 C180,110 360,20 540,70 C720,120 900,15 1080,65 C1260,115 1380,40 1440,55 L1440,130 L0,130 Z" />
            <path className="wave-path-2" fill="#007a78" fillOpacity="0.55"
                d="M0,80 C200,30 400,120 600,75 C800,30 1000,105 1200,60 C1310,38 1390,85 1440,70 L1440,130 L0,130 Z" />
            <path className="wave-path-3" fill={fill}
                d="M0,100 C150,60 320,125 520,90 C720,55 900,115 1100,78 C1260,50 1370,102 1440,88 L1440,130 L0,130 Z" />
        </svg>
    </div>
)

export function IPhone({ children, className = '', style = {} }) {
    return (
        <div className={className} style={{
            width: 220, borderRadius: 44,
            background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 40%, #111 100%)',
            padding: '10px',
            boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.12)',
            position: 'relative', ...style,
        }}>
            <div style={{ position: 'absolute', left: -3, top: 72, width: 3, height: 28, background: '#333', borderRadius: '2px 0 0 2px' }} />
            <div style={{ position: 'absolute', left: -3, top: 110, width: 3, height: 44, background: '#333', borderRadius: '2px 0 0 2px' }} />
            <div style={{ position: 'absolute', left: -3, top: 162, width: 3, height: 44, background: '#333', borderRadius: '2px 0 0 2px' }} />
            <div style={{ position: 'absolute', right: -3, top: 100, width: 3, height: 60, background: '#333', borderRadius: '0 2px 2px 0' }} />
            <div style={{ borderRadius: 36, overflow: 'hidden', background: '#000', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 88, height: 26, background: '#000', borderRadius: 20, zIndex: 10, boxShadow: '0 0 0 1px rgba(255,255,255,0.05)' }} />
                <div style={{ borderRadius: 36, overflow: 'hidden' }}>{children}</div>
            </div>
        </div>
    )
}