import { useState } from 'react'
import Navbar from '../components/Navbar'

const interests = [
  { label: 'Astrophysics', icon: 'rocket', strength: 95, color: '#adc6ff' },
  { label: 'Software Engineering', icon: 'code', strength: 88, color: '#a4c9ff' },
  { label: 'Science Fiction', icon: 'movie', strength: 82, color: '#d4e3ff' },
  { label: 'Ergonomics', icon: 'chair', strength: 76, color: '#ffb786' },
  { label: 'Music Production', icon: 'music_note', strength: 61, color: '#ffdcc6' },
  { label: 'Deep-sea Biology', icon: 'water', strength: 45, color: '#a4c9ff' },
]

const dataSources = [
  { label: 'Purchase History', desc: 'Used for product recommendations', icon: 'shopping_bag', active: true },
  { label: 'Viewing Habits', desc: 'Content preference analysis', icon: 'movie', active: true },
  { label: 'Learning Progress', desc: 'Course and skill recommendations', icon: 'school', active: true },
  { label: 'Device Telemetry', desc: 'Usage pattern optimization', icon: 'devices', active: false },
  { label: 'Location Data', desc: 'Geo-based recommendations', icon: 'location_on', active: false },
  { label: 'Social Connections', desc: 'Friend activity signals', icon: 'group', active: false },
]

const securityKeys = [
  { name: 'YubiKey 5 NFC', added: 'Added Jan 12, 2026', icon: 'key', primary: true },
  { name: 'Google Titan Key', added: 'Added Mar 3, 2026', icon: 'key', primary: false },
]

function Toggle({ active, onChange }) {
  return (
    <div
      onClick={() => onChange(!active)}
      style={{
        width: 44, height: 24, borderRadius: 12,
        background: active ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
        position: 'relative', cursor: 'pointer',
        transition: 'background 0.3s ease', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 2, left: active ? 22 : 2,
        width: 20, height: 20, borderRadius: '50%', background: 'white',
        transition: 'left 0.3s ease', boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }} />
    </div>
  )
}

export default function Profile() {
  const [sources, setSources] = useState(dataSources)

  const toggleSource = (i) => {
    setSources(prev => prev.map((s, idx) => idx === i ? { ...s, active: !s.active } : s))
  }

  const activeCount = sources.filter(s => s.active).length
  const privacyScore = Math.round(100 - (activeCount / sources.length) * 40)

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <main style={{ paddingTop: 96, padding: '96px 80px 80px', maxWidth: 1600, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 8 }}>Privacy Control Center</p>
            <h1 className="text-display-lg" style={{ color: 'var(--on-surface)' }}>Profile & Privacy</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="glass-pane" style={{ padding: '12px 24px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)' }}>verified_user</span>
              <div>
                <div style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginBottom: 2 }}>ENCRYPTION STATUS</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>Quantum Lock Active</div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Bento Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: 24, marginBottom: 24 }}>

          {/* Identity Encryption */}
          <div className="glass-pane-heavy" style={{ borderRadius: 24, padding: 28, textAlign: 'center' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>Identity Encryption</h3>
            <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', marginBottom: 20 }}>Quantum-resistant protection</p>
            <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 20px' }}>
              <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="68" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <circle cx="80" cy="80" r="68" fill="transparent"
                  stroke="var(--primary)" strokeWidth="10"
                  strokeDasharray="427" strokeDashoffset="64"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 12px rgba(173,198,255,0.6))' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 28 }}>lock</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--on-surface)' }}>85%</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[{ label: 'Data Encrypted', val: '12.4 GB' }, { label: 'Shield Layer', val: 'Level 4' }].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ color: 'var(--on-surface-variant)' }}>{item.label}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Score */}
          <div className="glass-pane" style={{ borderRadius: 24, padding: 28, textAlign: 'center' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>Privacy Score</h3>
            <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', marginBottom: 20 }}>Real-time rating</p>
            <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 20px' }}>
              <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="68" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                <circle cx="80" cy="80" r="68" fill="transparent"
                  stroke="var(--tertiary)" strokeWidth="10"
                  strokeDasharray="427"
                  strokeDashoffset={427 - (427 * privacyScore / 100)}
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 12px rgba(255,183,134,0.5))', transition: 'stroke-dashoffset 0.5s ease' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 32, fontWeight: 800, color: 'var(--on-surface)' }}>{privacyScore}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--tertiary)', letterSpacing: '0.05em' }}>/ 100</span>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', lineHeight: 1.5 }}>
              {privacyScore >= 80 ? "Excellent — You're in the top 10% for data privacy." : 'Good — Disable more data sources to improve.'}
            </p>
          </div>

          {/* Interest Map */}
          <div className="glass-pane" style={{ borderRadius: 24, padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>Interest Map</h3>
                <p style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>Your anonymized taste profile</p>
              </div>
              <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)' }}>explore</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {interests.map(item => (
                <div key={item.label} className="glass-pane" style={{ padding: 12, borderRadius: 12, textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <span className="material-symbols-outlined ms-fill" style={{ color: item.color, fontSize: 22, display: 'block', marginBottom: 6 }}>{item.icon}</span>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 6 }}>{item.label}</p>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 9999, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.strength}%`, background: item.color, borderRadius: 9999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Data Sources + Security Keys */}
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 24 }}>

          {/* Data Sources */}
          <div className="glass-pane" style={{ borderRadius: 24, padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>Data Source Governance</h3>
                <p style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>
                  {activeCount} of {sources.length} sources active
                </p>
              </div>
              <span className="glass-pane" style={{
                padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 700,
                color: activeCount <= 3 ? 'var(--primary)' : 'var(--tertiary)',
              }}>
                {activeCount <= 3 ? 'OPTIMIZED' : 'REVIEW NEEDED'}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sources.map((s, i) => (
                <div key={s.label} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'background 0.2s',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: s.active ? 'rgba(173,198,255,0.15)' : 'rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'background 0.3s',
                  }}>
                    <span className="material-symbols-outlined" style={{ color: s.active ? 'var(--primary)' : 'var(--on-surface-variant)', fontSize: 20 }}>{s.icon}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 2 }}>{s.label}</p>
                    <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{s.desc}</p>
                  </div>
                  <Toggle active={s.active} onChange={() => toggleSource(i)} />
                </div>
              ))}
            </div>
          </div>

          {/* Security Keys */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="glass-pane-heavy" style={{ borderRadius: 24, padding: 28, flex: 1 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 4 }}>Security Keys</h3>
              <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', marginBottom: 20 }}>Physical FIDO2 authentication</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                {securityKeys.map(k => (
                  <div key={k.name} style={{
                    padding: 16, borderRadius: 12,
                    background: k.primary ? 'rgba(173,198,255,0.1)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${k.primary ? 'rgba(173,198,255,0.3)' : 'rgba(255,255,255,0.05)'}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                    <span className="material-symbols-outlined ms-fill" style={{ color: k.primary ? 'var(--primary)' : 'var(--on-surface-variant)', fontSize: 24 }}>{k.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 2 }}>{k.name}</p>
                      <p style={{ fontSize: 11, color: 'var(--on-surface-variant)' }}>{k.added}</p>
                    </div>
                    {k.primary && <span className="glass-pane" style={{ padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 700, color: 'var(--primary)' }}>PRIMARY</span>}
                  </div>
                ))}
              </div>
              <button className="glass-pane" style={{
                width: '100%', padding: '12px', borderRadius: 12,
                color: 'var(--primary)', fontWeight: 700, fontSize: 13,
                border: '1px solid rgba(173,198,255,0.3)', cursor: 'pointer', background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                <span className="material-symbols-outlined">add</span>
                Register New Key
              </button>
            </div>

            {/* Account Info */}
            <div className="glass-pane" style={{ borderRadius: 24, padding: 28 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(77,142,255,0.25)', border: '2px solid rgba(173,198,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 30 }}>person</span>
                </div>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 2 }}>Aiden Voss</h4>
                  <p style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>aiden.voss@email.com</p>
                  <p style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600, marginTop: 4 }}>Member since Jan 2025</p>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { icon: 'edit', label: 'Edit Profile' },
                  { icon: 'download', label: 'Export My Data' },
                  { icon: 'delete_forever', label: 'Delete Account', danger: true },
                ].map(action => (
                  <button key={action.label} style={{
                    width: '100%', padding: '12px 16px', borderRadius: 10,
                    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
                    color: action.danger ? '#f87171' : 'var(--on-surface)',
                    fontSize: 14, fontWeight: 600, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 12,
                    transition: 'background 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: action.danger ? '#f87171' : 'var(--on-surface-variant)' }}>{action.icon}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
