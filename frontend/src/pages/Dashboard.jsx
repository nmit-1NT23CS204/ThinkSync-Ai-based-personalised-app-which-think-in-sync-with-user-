import Navbar from '../components/Navbar'

const tools = [
  {
    name: 'Split-Core Ultra X', price: '$249', match: '98%',
    desc: 'Precision mechanical engineering for sustained coding sessions.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk63hEPdBpRU7tQyw_noUqcUF5Ak84_XZVezvsOybfKjqTsmTVbvFzzD-e4xbQAjpbwg0OVaAiVhmrR4hyCA2grceUzla8P6Ujrtby_Egx3Yxr2qDaHuJiWsxHQ46tZeYB3JO9vEFo3rjAKQIWC_xlGhjYKsvIjoSMvWmUouChlFPoO-UiW-jmLVK7DfP2NPwiVk3C0Q3nM-Ws299AjE7ztmTBYUJcs50ZCHYjMKsSBJYPVvyjJTabag',
  },
  {
    name: 'Vertical Nexus 5', price: '$129', match: '94%',
    desc: 'Zero-tension vertical design with haptic gesture feedback.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1LRg-9XifvS1NMSR0L5HrkhuwTmh4puJd8aaSluCMDbDu9OoLG_xOrRpmAbMK4xNnmkWgDIQvlIjxkGWFcoNJpyoQZoKR1jWs1XXZUPxyZyc1V7oluZ5Nfs_nOzSofaeFApK41Pd3COePyrufLkoKhIq3GlVmVFzCJZDK_YX4sQqkahzBrrhcWdQD9R9llis84etb_F0KA9lsQ2pkwwQ1zj0scQmOIZzXIh23uxgD_7k1RHKmpnLC0A',
  },
  {
    name: 'Titan Flex Monitor Arm', price: '$180', match: '89%',
    desc: 'Heavy-duty gas spring arm for perfect screen positioning.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc_0OpAMdeRCyJ_l9M6DJgIjKux-oJyGpFA_85syq02mGe8Brd10Rj6iPyVm_4V_Ue5wmQAl3Acz2DNbO0k0Pj0Syy9QhrSgg9qEKcfMiFE4LmRg0Ru0c38DygYugypHRf3TWsTczoIZNqXBlxa3G0CUhvRtMfdh0oYmtwtB4p5_Vj8sXE2ZBvaXzhTV-UMH5TQc08vX5VJ6X92SjS5Sfz6oh22EDZnBX-qsj28E3JD2s1Z4wO5A2mKQ',
  },
  {
    name: 'Zenith Flow ANC', price: '$349', match: '85%',
    desc: 'Biometric noise cancellation for total deep work focus.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlv_CVOMMno4yyp-YDN9J6mCVUbZjSgNjC6ihLnM0SILkZh2--Vm30RnThvKcik55Uxq0fpJHkggJ_P0yam2dG9uvrSbSvHpTISZPeEyabKioZMXPKsvAzL0sQdElgUMg6epEtcJqiIjirfOnvpsvw9AQx4MI4XA8alXEfIDPgBwuWrlCythxQdG1C9lFtAS2Hf3Q2jTKy0upYAN_XnfwjzV2Gr1AL-UHdOC7aGAAQeiWQrzi9oSAd8Q',
  },
]

const courses = [
  {
    name: 'Observational Stellar Mechanics', rating: '4.8', duration: '6 hrs',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2njuHk-_4lc-ENDvr7xW0Xj_oT12MBv8HxBQ9EE20PPQWyyHbHye7SPL0m_7pjHFAYqE8ZVx5HIzWrqG0qSeGKjJASZD0DCNAiMAvZv5uerjlOTyIo6aK3K_logxcPKPAwv_IoLY5tPv47XVQrEJuOfIY7c4K8F_CVQUmMBjUVnFiWGR2qUyg5V7r9yPcO4M_kUB07Qnf8Tqfdi6Z7Qdw14UmCj3W06OqLZJf5TG8i0xFpKcq3enKUg',
  },
  {
    name: 'Orbital Mechanics for Interstellar Travel', rating: '4.9', duration: '15 hrs',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPT3fLAlz1opXzeKGDA4xND_cQ6pl9dL736RcGEeI1F0kNAwn-IRSKOgqSNtkH2_nsuO8oxwW6oCZxPmKW1Smb7sIiIeEQsyVTY6a7xUi4MHaNkzWjnZgUpcWd894bfaJd_XteQOqu8aNWX-WX1kTOwmFom9KpvUDGz4lissHIOwwA_hXp2wSl59lS14FWqWnn6DGMRp9bODZvWKacrYCxSECl7WFutWOCPmu_PvG49Qsl_q6IzLjDRg',
  },
]

function ToolCard({ tool }) {
  return (
    <div className="glass-pane" style={{
      minWidth: 300, borderRadius: 16, padding: 16,
      cursor: 'pointer', transition: 'transform 0.3s ease',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ position: 'relative', height: 192, borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
        <img src={tool.img} alt={tool.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div className="glass-pane" style={{
          position: 'absolute', top: 8, right: 8,
          padding: '4px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700, color: 'var(--primary)',
        }}>{tool.match} MATCH</div>
      </div>
      <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>{tool.name}</h4>
      <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', marginBottom: 16 }}>{tool.desc}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--on-surface)' }}>{tool.price}</span>
        <button style={{
          background: 'var(--primary)', color: 'var(--on-primary)',
          border: 'none', padding: 8, borderRadius: 8, cursor: 'pointer', display: 'flex',
        }}>
          <span className="material-symbols-outlined">add_shopping_cart</span>
        </button>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <main style={{ paddingTop: 96, paddingBottom: 128, padding: '96px 80px 128px', maxWidth: 1600, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 8 }}>
              Intelligence Core
            </p>
            <h1 className="text-display-lg" style={{ color: 'var(--on-surface)' }}>Unified Recommendations</h1>
          </div>
          <div className="glass-pane" style={{ padding: '12px 24px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--on-surface-variant)', marginBottom: 4 }}>SYNC STATUS</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', display: 'inline-block', animation: 'pulseSlow 2s infinite' }} />
                Live Optimization
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid: Interest Ecosystem + Privacy Budget */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 48 }}>

          {/* Interest Ecosystem */}
          <section className="glass-pane" style={{ borderRadius: 24, padding: 32, position: 'relative', overflow: 'hidden', height: 500 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, position: 'relative', zIndex: 10 }}>
              <div>
                <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 4 }}>Interest Ecosystem</h2>
                <p style={{ fontSize: 16, color: 'var(--on-surface-variant)' }}>Mapping cross-domain semantic bridges</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="glass-pane" style={{ padding: '8px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 600, color: 'var(--on-surface)', border: 'none', cursor: 'pointer' }}>2D VIEW</button>
                <button style={{ background: 'var(--primary)', color: 'var(--on-primary)', padding: '8px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer' }}>SPATIAL BRIDGE</button>
              </div>
            </div>
            {/* SVG Interest Graph */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', paddingTop: 80 }} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
              <defs>
                <radialGradient id="g1"><stop offset="0%" stopColor="#adc6ff" /><stop offset="100%" stopColor="#005ac2" /></radialGradient>
                <radialGradient id="g2"><stop offset="0%" stopColor="#ffb786" /><stop offset="100%" stopColor="#723600" /></radialGradient>
                <radialGradient id="g3"><stop offset="0%" stopColor="#a4c9ff" /><stop offset="100%" stopColor="#0267b8" /></radialGradient>
                <radialGradient id="g4"><stop offset="0%" stopColor="#d4e3ff" /><stop offset="100%" stopColor="#004883" /></radialGradient>
              </defs>
              <line className="bridge-line" x1="200" y1="120" x2="400" y2="220" stroke="rgba(173,198,255,0.3)" strokeWidth="2" />
              <line className="bridge-line" x1="600" y1="120" x2="400" y2="220" stroke="rgba(255,183,134,0.3)" strokeWidth="2" />
              <line className="bridge-line" x1="400" y1="220" x2="400" y2="350" stroke="rgba(164,201,255,0.3)" strokeWidth="2" />
              <line className="bridge-line" x1="200" y1="120" x2="400" y2="350" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <g style={{ cursor: 'pointer' }} transform="translate(200,120)">
                <circle r="45" fill="url(#g1)" />
                <text textAnchor="middle" dy="5" fill="white" fontSize="11" fontWeight="700">EDUCATION</text>
              </g>
              <g style={{ cursor: 'pointer' }} transform="translate(600,120)">
                <circle r="40" fill="url(#g2)" />
                <text textAnchor="middle" dy="5" fill="white" fontSize="10" fontWeight="700">ENTERTAINMENT</text>
              </g>
              <g style={{ cursor: 'pointer' }} transform="translate(400,220)">
                <circle r="55" fill="url(#g3)" filter="drop-shadow(0 0 20px rgba(164,201,255,0.5))" />
                <text textAnchor="middle" dy="5" fill="white" fontSize="12" fontWeight="700">THE BRIDGE</text>
              </g>
              <g style={{ cursor: 'pointer' }} transform="translate(400,350)">
                <circle r="35" fill="url(#g4)" />
                <text textAnchor="middle" dy="5" fill="white" fontSize="11" fontWeight="700">SHOP</text>
              </g>
            </svg>
          </section>

          {/* Privacy Budget */}
          <section className="glass-pane-heavy" style={{ borderRadius: 24, padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 8 }}>Privacy Budget</h2>
            <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', marginBottom: 32 }}>Daily anonymity allocation remaining</p>
            <div style={{ position: 'relative', width: 200, height: 200 }}>
              <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 256 256">
                <circle cx="128" cy="128" r="110" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <circle cx="128" cy="128" r="110" fill="transparent"
                  stroke="var(--primary)" strokeWidth="12"
                  strokeDasharray="691" strokeDashoffset="172"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 15px rgba(173,198,255,0.5))', transition: 'stroke-dashoffset 1s ease-out' }}
                />
              </svg>
              <div style={{
                position: 'absolute', inset: 0, display: 'flex',
                flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 40, fontWeight: 700, color: 'var(--on-surface)' }}>75%</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', letterSpacing: '0.1em' }}>SECURE</span>
              </div>
            </div>
            <div style={{ marginTop: 32, width: '100%' }}>
              {[
                { label: 'Identity Shielding', value: 'Active', pct: 75 },
                { label: 'Data Anonymization', value: '68%', pct: 68 },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
                    <span style={{ color: 'var(--on-surface-variant)' }}>{item.label}</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.value}</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.pct}%`, background: 'var(--primary)', borderRadius: 4 }} />
                  </div>
                </div>
              ))}
              <button className="glass-pane" style={{
                width: '100%', marginTop: 16, padding: '12px', borderRadius: 12,
                color: 'var(--primary)', fontWeight: 700, fontSize: 12, letterSpacing: '0.05em',
                border: '1px solid rgba(173,198,255,0.3)', cursor: 'pointer', background: 'transparent',
                transition: 'background 0.2s',
              }}>OPTIMIZE PERMISSIONS</button>
            </div>
          </section>
        </div>

        {/* Ergonomic Tools Carousel */}
        <section style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--tertiary)' }}>shopping_bag</span>
              <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Ergonomic Developer Tools</h2>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['chevron_left', 'chevron_right'].map(icon => (
                <button key={icon} className="glass-pane" style={{
                  width: 40, height: 40, borderRadius: '50%', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', border: 'none',
                  color: 'var(--on-surface)', cursor: 'pointer',
                }}>
                  <span className="material-symbols-outlined">{icon}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 16 }}>
            {tools.map(t => <ToolCard key={t.name} tool={t} />)}
          </div>
        </section>

        {/* Featured Course */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--secondary)' }}>school</span>
            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Astrophysics Course Path</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
            {/* Featured */}
            <div className="glass-pane-heavy" style={{
              borderRadius: 24, padding: 32,
              display: 'flex', gap: 32, alignItems: 'center',
              borderLeft: '4px solid var(--tertiary)',
              cursor: 'pointer',
            }}>
              <div style={{ flex: 1, borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9' }}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUZjaWfYrXKNO2Uu815sUG1m4QTx6DUTdUJhIKAEhrWaklslMnAnUCqp6V-FUPnxBIU8ngaMAzEkt5DV5ssK3lq682OjM-kLRN-H5Agslb5sygqrANmG4qHOpzg8cYDeqchelDxj2Jfb7bkXaOLH37rRi0MBUGEvVYduKW9LP7eITdldYLxToK5p6gN6CVjSs_HfXkCv72jyWw9hVNL2wO0OMS6bz_9y7-w_K-GT9482Evb_D15s9Xmw"
                  alt="Nebula"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ background: 'rgba(255,183,134,0.2)', color: 'var(--tertiary)', padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 600 }}>EXPERT</span>
                  <span style={{ fontSize: 12, color: 'var(--on-surface-variant)', fontWeight: 600 }}>12 MODULES</span>
                </div>
                <h3 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 12 }}>Quantum Cosmology & Black Hole Dynamics</h3>
                <p style={{ fontSize: 16, color: 'var(--on-surface-variant)' }}>Explore the frontiers of modern physics with Dr. Elias Thorne. Includes interactive VR modules.</p>
                <p style={{ marginTop: 12, fontSize: 14, color: 'var(--on-surface-variant)' }}>+4k learners enrolled</p>
              </div>
            </div>
            {/* Sidebar mini courses */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {courses.map(c => (
                <div key={c.name} className="glass-pane" style={{ padding: 16, borderRadius: 16, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer', transition: 'background 0.2s' }}>
                  <div style={{ width: 80, height: 80, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
                    <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <h5 style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>{c.name}</h5>
                    <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{c.rating} Rating • {c.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
