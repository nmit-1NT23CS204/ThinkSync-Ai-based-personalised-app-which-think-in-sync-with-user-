export default function Footer() {
  return (
    <footer style={{
      background: 'rgba(6,14,32,0.8)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      paddingTop: 64, paddingBottom: 64,
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 64, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 24 }}>
                shield_with_heart
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>ThinkSync</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
              Empowering your digital lifestyle through crystalline design and quantum-speed technology.
            </p>
          </div>

          {[
            { title: 'Shop', links: ['All Products', 'Limited Editions', 'Accessories', 'Bundles'] },
            { title: 'Support', links: ['Help Center', 'Shipping', 'Returns', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h5 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--on-surface)', marginBottom: 16, textTransform: 'uppercase' }}>{col.title}</h5>
              <ul style={{ listStyle: 'none' }}>
                {col.links.map(l => (
                  <li key={l} style={{ fontSize: 14, color: 'var(--on-surface-variant)', marginBottom: 8, cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--on-surface-variant)'}
                  >{l}</li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--on-surface)', marginBottom: 16, textTransform: 'uppercase' }}>Newsletter</h5>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="email" placeholder="Email address" style={{
                flex: 1, background: 'var(--surface-container)', padding: '10px 14px',
                borderRadius: 8, border: '1px solid var(--outline-variant)',
                color: 'var(--on-surface)', outline: 'none', fontSize: 14,
              }} />
              <button style={{
                background: 'var(--primary)', color: 'var(--on-primary)',
                padding: '10px 20px', borderRadius: 8, border: 'none',
                fontWeight: 700, cursor: 'pointer',
              }}>Join</button>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: 24, display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', fontSize: 12, color: 'var(--on-surface-variant)',
        }}>
          <p>© 2026 ThinkSync. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 32 }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
