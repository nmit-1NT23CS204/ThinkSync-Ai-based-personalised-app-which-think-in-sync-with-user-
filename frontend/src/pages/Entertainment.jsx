import Navbar from '../components/Navbar'

const categories = [
  { label: 'Sci-Fi Frontiers', icon: 'rocket', items: '142 titles', color: '#adc6ff' },
  { label: 'True Docuseries', icon: 'public', items: '89 titles', color: '#a4c9ff' },
  { label: 'Psychological Thrillers', icon: 'psychology', items: '203 titles', color: '#ffb786' },
  { label: 'Animation & Beyond', icon: 'animation', items: '67 titles', color: '#d4e3ff' },
]

const featured = [
  {
    title: 'Andromeda Breach', genre: 'SCI-FI', rating: '9.1', year: '2026',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6FbdGpKnP4PTJVS3W7kpPaqQNs-g89QkNb5HoWMsR0JFZKJVwJ22WqORJZcLW8oZi9z8wCJV_rfJksMGjXqMb-FKR2-qxdX1-1LL4LK_oLh1oIqbQGD1HvOmKl8p7M9FjS9NkqnpEHQu-Yv1gxDHETWXMOX1rF3X7f2GjqDRt90rUOHoSGNl5TaLHYqJ2GxnBfXLUg5OFn_zqiXTK5dOE08L53ADFv6LxcK0GGrg4YQRX6MKOTe2A',
  },
  {
    title: 'Neural Chronicles', genre: 'THRILLER', rating: '8.7', year: '2025',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmFqfWqDDN0mxP_YaGqDt16eFMsGt9nCqSyKPLMd9i3G-7lUV_MkK0UdI8JKBC2sI0c56hwCWsmvlHFioMvbDlD-8tP3S0m9FW3l_XEWZK9nMh5aIGsWbqRmIb5eR6z3gMxixCqC1mUW8FPj3AeivIDFp5vFP8rLHhkT8x9D6Dn3rS1gN0H7hn8pP3eR6z3gMxixCqC1mUW8FPj3Ae',
  },
  {
    title: 'Submerged Epoch', genre: 'DOCUMENTARY', rating: '8.2', year: '2025',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-UakGE9QTJXiR1W3kCvkzNSEg0Hy6rWsN4JiAz0YiLv5Ts3z5i3u7v9m9N8XTnGTb13hTm7q8ZjLyJnXdZUXBcnMd3hD0HFNhG8c3S2K1xt6mBP2E_C7HPViqV5KeVHM-P8YZA8vSiD0z7M-SKmJIeB-lJaBNiEPagg',
  },
  {
    title: 'Prism Wanderers', genre: 'ANIMATION', rating: '9.4', year: '2026',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUZjaWfYrXKNO2Uu815sUG1m4QTx6DUTdUJhIKAEhrWaklslMnAnUCqp6V-FUPnxBIU8ngaMAzEkt5DV5ssK3lq682OjM-kLRN-H5Agslb5sygqrANmG4qHOpzg8cYDeqchelDxj2Jfb7bkXaOLH37rRi0MBUGEvVYduKW9LP7eITdldYLxToK5p6gN6CVjSs_HfXkCv72jyWw9hVNL2wO0OMS6bz_9y7-w_K-GT9482Evb_D15s9Xmw',
  },
]

const vault = [
  {
    title: 'Starfield Zero', year: '2024', genre: 'SCI-FI',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrw8-B8iUPFedXL9ODFK9hWrLEEODj63eeP7Q4GU5yJPMIjl_JkFpXWj3hQIYeYuX1fZPFEV_wjRRGMcBJm0e6MLvbM65pqCZ_YaS-kVpKE3LNBPGRJj5OsHr8CFQD6vxmQ78YQVJG7y_fDJFjc2H3qx2NN4EMfq7A4',
  },
  {
    title: 'Echoes in Amber', year: '2023', genre: 'DRAMA',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBD6tqUDrz0IxpRy5DMPQP4MJN8xcMy_sAnqB_Ym2jqcYCT6tJEPYQA_O5t6a0i_Y_PvW0xYA3DtfIzYlGVq7PINQZRrKo0GbG1-lxMQkKa6cTJwj3Jt4HJG9lFxnqiMpnU_A7Y_3hEf-3Q',
  },
  {
    title: 'The Void Observer', year: '2022', genre: 'THRILLER',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUZjaWfYrXKNO2Uu815sUG1m4QTx6DUTdUJhIKAEhrWaklslMnAnUCqp6V-FUPnxBIU8ngaMAzEkt5DV5ssK3lq682OjM-kLRN-H5Agslb5sygqrANmG4qHOpzg8cYDeqchelDxj2Jfb7bkXaOLH37rRi0MBUGEvVYduKW9LP7eITdldYLxToK5p6gN6CVjSs_HfXkCv72jyWw9hVNL2wO0OMS6bz_9y7-w_K-GT9482Evb_D15s9Xmw',
  },
]

function MovieCard({ movie, size = 'md' }) {
  const h = size === 'lg' ? 280 : 200
  return (
    <div style={{
      minWidth: size === 'lg' ? 320 : 240,
      borderRadius: 16, overflow: 'hidden', position: 'relative', cursor: 'pointer',
      flexShrink: 0, height: h,
      transition: 'transform 0.3s ease',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <img src={movie.img} alt={movie.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)',
      }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16 }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
          <span style={{
            background: 'rgba(173,198,255,0.2)', color: 'var(--primary)',
            padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
          }}>{movie.genre}</span>
          {movie.rating && <span style={{
            background: 'rgba(255,183,134,0.2)', color: 'var(--tertiary)',
            padding: '2px 8px', borderRadius: 4, fontSize: 10, fontWeight: 700,
          }}>★ {movie.rating}</span>}
        </div>
        <p style={{ fontSize: 14, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{movie.title}</p>
      </div>
    </div>
  )
}

export default function Entertainment() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <main style={{ paddingTop: 80 }}>

        {/* Cinematic Hero */}
        <section style={{ position: 'relative', height: 720, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0 }}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6FbdGpKnP4PTJVS3W7kpPaqQNs-g89QkNb5HoWMsR0JFZKJVwJ22WqORJZcLW8oZi9z8wCJV_rfJksMGjXqMb-FKR2-qxdX1-1LL4LK_oLh1oIqbQGD1HvOmKl8p7M9FjS9NkqnpEHQu-Yv1gxDHETWXMOX1rF3X7f2GjqDRt90rUOHoSGNl5TaLHYqJ2GxnBfXLUg5OFn_zqiXTK5dOE08L53ADFv6LxcK0GGrg4YQRX6MKOTe2A"
              alt="Hero"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, rgba(11,19,38,0.95) 30%, transparent 100%)',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(11,19,38,0.8) 0%, transparent 50%)',
            }} />
          </div>

          <div style={{
            position: 'relative', zIndex: 10, height: '100%',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '0 80px', maxWidth: 800,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div className="glass-pane" style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 16px', borderRadius: 9999,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', animation: 'pulseSlow 2s infinite', display: 'inline-block' }} />
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--primary)' }}>LIVE ANALYTICS</span>
              </div>
              <div className="glass-pane" style={{ padding: '6px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--on-surface)' }}>
                FEATURED PREMIERE
              </div>
            </div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 12 }}>Science Fiction • 2026</p>
            <h1 style={{ fontSize: 72, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1, color: 'white', marginBottom: 24 }}>
              Andromeda<br />
              <span style={{ color: 'var(--primary)' }}>Breach</span>
            </h1>
            <p style={{ fontSize: 18, color: 'rgba(218,226,253,0.8)', marginBottom: 40, maxWidth: 560, lineHeight: 1.7 }}>
              When the boundary between universes collapses, one physicist must choose between saving reality and reuniting with the past she lost.
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'var(--primary)', color: 'var(--on-primary)',
                padding: '16px 32px', borderRadius: 9999, border: 'none',
                fontSize: 14, fontWeight: 700, cursor: 'pointer',
                transition: 'transform 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <span className="material-symbols-outlined ms-fill">play_circle</span>
                Watch Now
              </button>
              <button className="glass-pane" style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '16px 32px', borderRadius: 9999, border: 'none',
                fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', cursor: 'pointer',
              }}>
                <span className="material-symbols-outlined">add</span>
                Add to Watchlist
              </button>
            </div>
          </div>
        </section>

        {/* Category Bento Grid */}
        <section style={{ padding: '64px 80px' }}>
          <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 32 }}>Browse by Genre</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {categories.map(cat => (
              <div key={cat.label} className="glass-pane" style={{
                padding: 24, borderRadius: 20, cursor: 'pointer',
                transition: 'all 0.3s ease', textAlign: 'center',
                borderTop: `3px solid ${cat.color}40`,
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.background = 'rgba(23,31,51,0.7)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = '' }}
              >
                <span className="material-symbols-outlined ms-fill" style={{ fontSize: 36, color: cat.color, marginBottom: 12, display: 'block' }}>{cat.icon}</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>{cat.label}</h3>
                <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{cat.items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Scroll */}
        <section style={{ padding: '0 80px 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Recommended for You</h2>
            <a href="#" style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>View All</a>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 16 }}>
            {featured.map(m => <MovieCard key={m.title} movie={m} size="lg" />)}
            {featured.map(m => <MovieCard key={m.title + '2'} movie={{ ...m, title: m.title + ' S2' }} size="lg" />)}
          </div>
        </section>

        {/* Editor's Vault */}
        <section style={{ padding: '0 80px 64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--tertiary)' }}>lock</span>
            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Editor's Vault</h2>
            <span className="glass-pane" style={{ padding: '2px 10px', borderRadius: 9999, fontSize: 10, fontWeight: 700, color: 'var(--tertiary)' }}>CURATED</span>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 20, overflowX: 'auto', paddingBottom: 16 }}>
            {vault.map(m => <MovieCard key={m.title} movie={m} />)}
            {vault.map(m => <MovieCard key={m.title + 'b'} movie={{ ...m, title: m.title + ' II' }} />)}
          </div>
        </section>

        {/* Stats Strip */}
        <div className="glass-pane" style={{ margin: '0 80px 64px', borderRadius: 20, padding: 32 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, textAlign: 'center' }}>
            {[
              { label: 'Titles', value: '12,500+' },
              { label: 'Your Watch Time', value: '847 hrs' },
              { label: 'Saved', value: '134' },
              { label: 'Completion Rate', value: '78%' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: 'var(--on-surface-variant)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
