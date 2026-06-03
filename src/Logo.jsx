/* ─── USDT GLOBAL WALLET — LOGO COMPONENT ───────────────────────────────── */
/* Usage:
   <Logo />                  → icon + full wordmark (default)
   <Logo compact />          → icon + short wordmark (for nav)
   <Logo iconOnly />         → just the square icon
   <Logo dark />             → white wordmark (for dark/teal backgrounds)
   <Logo size={34} />        → control icon size (default 34)
*/

export default function Logo({ compact = false, iconOnly = false, dark = false, size = 34 }) {
  const teal = '#00b4b0'
  const navy = '#0d1f2d'
  const wordColor = dark ? 'white' : '#0d1f2d'
  const subColor = dark ? 'rgba(255,255,255,0.5)' : '#6b8a9a'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
      {/* ── ICON MARK ── */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base square */}
          <rect width="44" height="44" rx="11" fill={teal}/>
          {/* Shine overlay */}
          <rect width="44" height="22" rx="11" fill="white" fillOpacity="0.12"/>
          {/* G letterform */}
          <text
            x="22" y="30"
            textAnchor="middle"
            fontFamily="'Sora', sans-serif"
            fontWeight="800"
            fontSize="26"
            fill="white"
            letterSpacing="-1"
          >G</text>
          {/* ₮ badge — bottom right corner */}
          <rect x="28" y="28" width="14" height="14" rx="5" fill={navy} fillOpacity="0.65"/>
          <text
            x="35" y="38"
            textAnchor="middle"
            fontFamily="'Sora', sans-serif"
            fontWeight="700"
            fontSize="9"
            fill="white"
          >₮</text>
        </svg>
      </div>

      {/* ── WORDMARK ── */}
      {!iconOnly && (
        compact ? (
          /* Short version for nav */
          <div style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 800,
            fontSize: '1rem',
            color: wordColor,
            letterSpacing: '-0.3px',
            lineHeight: 1,
            transition: 'color 0.3s',
          }}>
            USDT Global Wallet
          </div>
        ) : (
          /* Full two-line version */
          <div style={{ lineHeight: 1.15 }}>
            <div style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 800,
              fontSize: '1rem',
              color: wordColor,
              letterSpacing: '-0.3px',
              transition: 'color 0.3s',
            }}>
              USDT Global
            </div>
            <div style={{
              fontFamily: "'Sora', sans-serif",
              fontWeight: 800,
              fontSize: '1rem',
              color: teal,
              letterSpacing: '-0.3px',
            }}>
              Wallet
            </div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: '0.6rem',
              color: subColor,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginTop: 3,
            }}>
              Secure · Fast · Borderless
            </div>
          </div>
        )
      )}
    </div>
  )
}