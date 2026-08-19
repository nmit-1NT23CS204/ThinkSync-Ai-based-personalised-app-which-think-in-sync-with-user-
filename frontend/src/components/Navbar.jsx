import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/entertainment', label: 'Entertainment', icon: 'movie' },
  { to: '/education', label: 'Education', icon: 'school' },
  { to: '/shop', label: 'Shop', icon: 'shopping_bag' },
]

export default function Navbar({ cartCount = 2 }) {
  const { pathname } = useLocation()

  return (
    <header style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 50,
      background: 'rgba(11,19,38,0.6)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 80px', maxWidth: 1440, margin: '0 auto',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 28 }}>
            shield_with_heart
          </span>
          <span style={{
            fontSize: 20, fontWeight: 700, color: 'var(--primary)',
            letterSpacing: '-0.02em', lineHeight: 1,
          }}>ThinkSync</span>
        </Link>

        {/* Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {navLinks.map(({ to, label }) => {
            const active = pathname === to || (to !== '/' && pathname.startsWith(to))
            return (
              <Link key={to} to={to} style={{
                padding: '8px 16px', borderRadius: 9999,
                fontSize: 12, fontWeight: 600, letterSpacing: '0.05em',
                color: active ? 'var(--primary)' : 'var(--on-surface-variant)',
                background: active ? 'rgba(77,142,255,0.15)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}>{label}</Link>
            )
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={{
            padding: 8, borderRadius: '50%', background: 'none', border: 'none',
            color: 'var(--on-surface-variant)', cursor: 'pointer',
            transition: 'background 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          <Link to="/shop" style={{ position: 'relative', padding: 8, borderRadius: '50%', color: 'var(--on-surface)', cursor: 'pointer', display: 'flex' }}>
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: 2, right: 2,
                width: 16, height: 16, background: 'var(--primary)',
                color: 'var(--on-primary)', fontSize: 10, fontWeight: 700,
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{cartCount}</span>
            )}
          </Link>

          <Link to="/profile" style={{ display: 'flex' }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(77,142,255,0.25)',
              border: '1px solid rgba(173,198,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}>
              <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)' }}>
                account_circle
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}
