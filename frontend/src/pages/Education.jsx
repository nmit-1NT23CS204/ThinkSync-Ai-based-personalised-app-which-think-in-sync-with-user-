import { useState } from 'react'
import Navbar from '../components/Navbar'

const sideNav = [
  { icon: 'dashboard', label: 'Dashboard', active: true },
  { icon: 'play_circle', label: 'My Courses' },
  { icon: 'explore', label: 'Discover' },
  { icon: 'bookmark', label: 'Saved' },
  { icon: 'leaderboard', label: 'Progress' },
  { icon: 'group', label: 'Community' },
]

const skillData = [
  { skill: 'Mathematics', value: 82 },
  { skill: 'Computation', value: 65 },
  { skill: 'Cosmology', value: 90 },
  { skill: 'Lab Skills', value: 48 },
  { skill: 'Programming', value: 71 },
]

const courses = [
  {
    title: 'Quantum Cosmology & Black Hole Dynamics',
    level: 'Expert', progress: 68, modules: 12,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUZjaWfYrXKNO2Uu815sUG1m4QTx6DUTdUJhIKAEhrWaklslMnAnUCqp6V-FUPnxBIU8ngaMAzEkt5DV5ssK3lq682OjM-kLRN-H5Agslb5sygqrANmG4qHOpzg8cYDeqchelDxj2Jfb7bkXaOLH37rRi0MBUGEvVYduKW9LP7eITdldYLxToK5p6gN6CVjSs_HfXkCv72jyWw9hVNL2wO0OMS6bz_9y7-w_K-GT9482Evb_D15s9Xmw',
  },
  {
    title: 'Observational Stellar Mechanics',
    level: 'Advanced', progress: 34, modules: 8,
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2njuHk-_4lc-ENDvr7xW0Xj_oT12MBv8HxBQ9EE20PPQWyyHbHye7SPL0m_7pjHFAYqE8ZVx5HIzWrqG0qSeGKjJASZD0DCNAiMAvZv5uerjlOTyIo6aK3K_logxcPKPAwv_IoLY5tPv47XVQrEJuOfIY7c4K8F_CVQUmMBjUVnFiWGR2qUyg5V7r9yPcO4M_kUB07Qnf8Tqfdi6Z7Qdw14UmCj3W06OqLZJf5TG8i0xFpKcq3enKUg',
  },
]

const quickWins = [
  { title: 'Doppler Effect Mastery', time: '15 min', xp: 50, icon: 'waves' },
  { title: 'Red Giants Explained', time: '20 min', xp: 75, icon: 'wb_sunny' },
  { title: 'Dark Matter Introduction', time: '10 min', xp: 40, icon: 'dark_mode' },
]

const SIDES = 5
function SkillRadar({ data }) {
  const cx = 150, cy = 150, r = 110
  const angle = i => ((Math.PI * 2 * i) / SIDES) - Math.PI / 2
  const pt = (i, frac) => ({
    x: cx + r * frac * Math.cos(angle(i)),
    y: cy + r * frac * Math.sin(angle(i)),
  })
  const gridPts = lvl => data.map((_, i) => pt(i, lvl / 5)).map(p => `${p.x},${p.y}`).join(' ')
  const valPts = data.map((d, i) => pt(i, d.value / 100)).map(p => `${p.x},${p.y}`).join(' ')

  return (
    <svg viewBox="0 0 300 300" style={{ width: '100%', maxWidth: 300 }}>
      {[1, 2, 3, 4, 5].map(l => (
        <polygon key={l} points={gridPts(l)} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      ))}
      {data.map((_, i) => {
        const end = pt(i, 1)
        return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      })}
      <polygon points={valPts} fill="rgba(173,198,255,0.2)" stroke="var(--primary)" strokeWidth="2" />
      {data.map((d, i) => {
        const label = pt(i, 1.18)
        return <text key={d.skill} x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle" fill="var(--on-surface-variant)" fontSize="11" fontWeight="600">{d.skill}</text>
      })}
    </svg>
  )
}

export default function Education() {
  const [active, setActive] = useState(0)
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ display: 'flex', flex: 1, paddingTop: 80 }}>

        {/* Sidebar */}
        <aside className="glass-pane-heavy" style={{
          width: 260, position: 'fixed', top: 80, bottom: 0,
          left: 0, padding: '32px 0', display: 'flex', flexDirection: 'column',
          borderRight: '1px solid rgba(255,255,255,0.05)', overflowY: 'auto',
        }}>
          <div style={{ padding: '0 24px 24px' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'rgba(77,142,255,0.25)', border: '2px solid rgba(173,198,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
            }}>
              <span className="material-symbols-outlined ms-fill" style={{ fontSize: 32, color: 'var(--primary)' }}>person</span>
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 2 }}>Aiden Voss</h3>
            <p style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>Astrophysics Learner</p>
            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--on-surface-variant)' }}>Level 12 Progress</span>
                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>2,450 / 3,000 XP</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: '82%', height: '100%', background: 'var(--primary)', borderRadius: 3 }} />
              </div>
            </div>
          </div>
          <nav>
            {sideNav.map((item, i) => (
              <button key={item.label} onClick={() => setActive(i)} style={{
                width: '100%', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 16,
                background: active === i ? 'rgba(173,198,255,0.1)' : 'none',
                color: active === i ? 'var(--primary)' : 'var(--on-surface-variant)',
                border: 'none', cursor: 'pointer',
                borderRight: active === i ? '3px solid var(--primary)' : '3px solid transparent',
                fontWeight: active === i ? 700 : 400, fontSize: 15,
                transition: 'all 0.2s ease', textAlign: 'left',
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div style={{ marginTop: 'auto', padding: '0 24px 24px' }}>
            <div className="glass-pane" style={{ padding: 16, borderRadius: 16, textAlign: 'center' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--tertiary)', fontSize: 28 }}>emoji_events</span>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--on-surface)', marginTop: 4 }}>3-day streak!</p>
              <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>Keep it up 🔥</p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main style={{ marginLeft: 260, flex: 1, padding: '32px 48px', maxWidth: 1200 }}>
          {/* Hero */}
          <div className="glass-pane-heavy" style={{
            borderRadius: 24, padding: 40, marginBottom: 32,
            background: 'linear-gradient(135deg, rgba(0,46,106,0.5), rgba(23,31,51,0.6))',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 8 }}>Currently Studying</p>
              <h1 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 16, fontSize: 36 }}>Astrophysics &<br />Quantum Cosmology</h1>
              <p style={{ fontSize: 16, color: 'var(--on-surface-variant)', maxWidth: 520, marginBottom: 24 }}>You're in the top 5% of learners this week. Complete 3 more modules to unlock Expert Badge.</p>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {[
                  { icon: 'book', label: 'Active Courses', value: '4' },
                  { icon: 'timer', label: 'Hours This Week', value: '12.5' },
                  { icon: 'star', label: 'XP Earned', value: '1,240' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)' }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--on-surface)' }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: 'var(--on-surface-variant)' }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2-col grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24, marginBottom: 32 }}>

            {/* Active Courses */}
            <div>
              <h2 className="text-headline-mobile" style={{ color: 'var(--on-surface)', marginBottom: 16 }}>Active Courses</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {courses.map(c => (
                  <div key={c.title} className="glass-pane" style={{ borderRadius: 16, overflow: 'hidden', display: 'flex', cursor: 'pointer', transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div style={{ width: 120, flexShrink: 0 }}>
                      <img src={c.img} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: 20, flex: 1 }}>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                        <span style={{ background: 'rgba(173,198,255,0.15)', color: 'var(--primary)', padding: '2px 10px', borderRadius: 9999, fontSize: 11, fontWeight: 700 }}>{c.level}</span>
                        <span style={{ fontSize: 11, color: 'var(--on-surface-variant)', fontWeight: 600 }}>{c.modules} MODULES</span>
                      </div>
                      <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 12 }}>{c.title}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ width: `${c.progress}%`, height: '100%', background: 'var(--primary)', borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>{c.progress}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Gap Radar */}
            <div className="glass-pane" style={{ borderRadius: 20, padding: 24 }}>
              <h2 className="text-headline-mobile" style={{ color: 'var(--on-surface)', marginBottom: 4 }}>Skill Gap Analysis</h2>
              <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', marginBottom: 16 }}>Your current proficiency map</p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <SkillRadar data={skillData} />
              </div>
            </div>
          </div>

          {/* Quick Wins */}
          <div>
            <h2 className="text-headline-mobile" style={{ color: 'var(--on-surface)', marginBottom: 16 }}>Quick Wins</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
              {quickWins.map(q => (
                <div key={q.title} className="glass-pane" style={{
                  padding: 20, borderRadius: 16, cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(173,198,255,0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '' }}
                >
                  <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 28, marginBottom: 12, display: 'block' }}>{q.icon}</span>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 8 }}>{q.title}</h4>
                  <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--on-surface-variant)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 14 }}>schedule</span> {q.time}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--tertiary)' }}>
                      <span className="material-symbols-outlined ms-fill" style={{ fontSize: 14 }}>bolt</span> +{q.xp} XP
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
