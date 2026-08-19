import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const images = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCk63hEPdBpRU7tQyw_noUqcUF5Ak84_XZVezvsOybfKjqTsmTVbvFzzD-e4xbQAjpbwg0OVaAiVhmrR4hyCA2grceUzla8P6Ujrtby_Egx3Yxr2qDaHuJiWsxHQ46tZeYB3JO9vEFo3rjAKQIWC_xlGhjYKsvIjoSMvWmUouChlFPoO-UiW-jmLVK7DfP2NPwiVk3C0Q3nM-Ws299AjE7ztmTBYUJcs50ZCHYjMKsSBJYPVvyjJTabag',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA1LRg-9XifvS1NMSR0L5HrkhuwTmh4puJd8aaSluCMDbDu9OoLG_xOrRpmAbMK4xNnmkWgDIQvlIjxkGWFcoNJpyoQZoKR1jWs1XXZUPxyZyc1V7oluZ5Nfs_nOzSofaeFApK41Pd3COePyrufLkoKhIq3GlVmVFzCJZDK_YX4sQqkahzBrrhcWdQD9R9llis84etb_F0KA9lsQ2pkwwQ1zj0scQmOIZzXIh23uxgD_7k1RHKmpnLC0A',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAc_0OpAMdeRCyJ_l9M6DJgIjKux-oJyGpFA_85syq02mGe8Brd10Rj6iPyVm_4V_Ue5wmQAl3Acz2DNbO0k0Pj0Syy9QhrSgg9qEKcfMiFE4LmRg0Ru0c38DygYugypHRf3TWsTczoIZNqXBlxa3G0CUhvRtMfdh0oYmtwtB4p5_Vj8sXE2ZBvaXzhTV-UMH5TQc08vX5VJ6X92SjS5Sfz6oh22EDZnBX-qsj28E3JD2s1Z4wO5A2mKQ',
]

const features = [
  { icon: 'psychology', title: 'AI-Matched to You', desc: 'Selected based on 847 hours of coding session analysis and ergonomic profile mapping.' },
  { icon: 'spa', title: 'Ergonomic Science', desc: 'Reduces wrist strain by 65% compared to traditional keyboard designs. Clinically tested.' },
  { icon: 'shield', title: 'Privacy-Safe Purchase', desc: 'Anonymous recommendation engine. Your biometric data never leaves your device.' },
]

const bundles = [
  { name: 'Developer Bundle', price: '$379', img: images[1] },
  { name: 'Focus Bundle', price: '$529', img: images[2] },
]

const reviews = [
  { name: 'Marcus L.', rating: 5, date: 'Jan 2026', comment: 'Typing on this keyboard feels like flying. My RSI is completely gone after 2 months.' },
  { name: 'Yuki T.', rating: 5, date: 'Dec 2025', comment: 'The split design felt weird at first but now I can never go back. Productivity up 40%.' },
  { name: 'Sarah M.', rating: 4, date: 'Nov 2025', comment: 'Great build quality. Wish the carrying case was included.' },
]

const colors = [
  { name: 'Midnight', color: '#1e293b' },
  { name: 'Arctic', color: '#e2e8f0' },
  { name: 'Arctic Blue', color: '#60a5fa' },
  { name: 'Ember', color: '#f97316' },
]

export default function ProductDetail() {
  const [selected, setSelected] = useState(0)
  const [colorSel, setColorSel] = useState(0)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar cartCount={added ? 3 : 2} />
      <main style={{ paddingTop: 80, flex: 1 }}>

        {/* Breadcrumb */}
        <div style={{ padding: '20px 80px', display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: 'var(--on-surface-variant)' }}>
          <Link to="/shop" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Shop</Link>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>chevron_right</span>
          <span>Ergonomic Keyboards</span>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>chevron_right</span>
          <span style={{ color: 'var(--on-surface)' }}>Split-Core Ultra X</span>
        </div>

        {/* Main 7/5 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: 40, padding: '0 80px', marginBottom: 80 }}>

          {/* Gallery */}
          <div>
            <div style={{
              height: 480, borderRadius: 24, overflow: 'hidden', marginBottom: 16,
              background: 'rgba(23,31,51,0.6)',
            }}>
              <img
                src={images[selected]}
                alt="Product"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {images.map((img, i) => (
                <div key={i} onClick={() => setSelected(i)} style={{
                  width: 100, height: 80, borderRadius: 12, overflow: 'hidden', cursor: 'pointer',
                  border: `2px solid ${selected === i ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
                  transition: 'border-color 0.2s',
                }}>
                  <img src={img} alt={`View ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Info pane */}
          <div className="glass-pane" style={{ borderRadius: 24, padding: 32, position: 'sticky', top: 100, height: 'fit-content' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(173,198,255,0.15)', color: 'var(--primary)', padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 700 }}>98% MATCH</span>
              <span style={{ background: 'rgba(255,183,134,0.15)', color: 'var(--tertiary)', padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 700 }}>TOP PICK</span>
              <span style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--on-surface-variant)', padding: '4px 12px', borderRadius: 9999, fontSize: 11, fontWeight: 700 }}>★ 4.9 (1,247 reviews)</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--on-surface)', lineHeight: 1.2, marginBottom: 16 }}>Split-Core Ultra X Mechanical Keyboard</h1>
            <p style={{ fontSize: 15, color: 'var(--on-surface-variant)', marginBottom: 24, lineHeight: 1.7 }}>
              Precision mechanical engineering for sustained coding sessions. Engineered for software engineers who demand perfection.
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 40, fontWeight: 800, color: 'var(--on-surface)' }}>$249</span>
              <span style={{ fontSize: 20, color: 'var(--on-surface-variant)', textDecoration: 'line-through' }}>$299</span>
              <span style={{ background: 'rgba(255,183,134,0.2)', color: 'var(--tertiary)', padding: '4px 10px', borderRadius: 8, fontSize: 13, fontWeight: 700 }}>17% OFF</span>
            </div>

            {/* Colors */}
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-surface-variant)', marginBottom: 12, letterSpacing: '0.05em' }}>COLOR: <span style={{ color: 'var(--on-surface)' }}>{colors[colorSel].name}</span></p>
              <div style={{ display: 'flex', gap: 10 }}>
                {colors.map((c, i) => (
                  <button key={c.name} onClick={() => setColorSel(i)} style={{
                    width: 36, height: 36, borderRadius: '50%', background: c.color,
                    border: `3px solid ${colorSel === i ? 'var(--primary)' : 'rgba(255,255,255,0.15)'}`,
                    cursor: 'pointer', outline: 'none', transition: 'border-color 0.2s',
                  }} title={c.name} />
                ))}
              </div>
            </div>

            {/* Stock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 13, color: 'var(--on-surface-variant)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
              In stock — ships within 2 business days
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <button onClick={handleAdd} style={{
                flex: 1, padding: '16px', borderRadius: 12, border: 'none',
                background: added ? '#4ade80' : 'var(--primary)',
                color: added ? '#003000' : 'var(--on-primary)',
                fontSize: 15, fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.3s',
              }}>
                <span className="material-symbols-outlined ms-fill">{added ? 'check_circle' : 'add_shopping_cart'}</span>
                {added ? 'Added!' : 'Add to Cart'}
              </button>
              <button className="glass-pane" style={{
                padding: '16px', borderRadius: 12, border: 'none',
                color: 'var(--on-surface)', cursor: 'pointer',
              }}>
                <span className="material-symbols-outlined">favorite_border</span>
              </button>
            </div>
            <button style={{
              width: '100%', padding: '16px', borderRadius: 12,
              background: 'rgba(173,198,255,0.1)', border: '1px solid rgba(173,198,255,0.3)',
              color: 'var(--primary)', fontSize: 15, fontWeight: 700, cursor: 'pointer',
              transition: 'background 0.2s',
            }}>Buy Now</button>
          </div>
        </div>

        {/* Why We Recommend */}
        <section style={{ padding: '0 80px 64px' }}>
          <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 32 }}>Why We Recommend This</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {features.map(f => (
              <div key={f.title} className="glass-pane" style={{ padding: 32, borderRadius: 20, borderTop: '3px solid rgba(173,198,255,0.3)' }}>
                <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 36, marginBottom: 16, display: 'block' }}>{f.icon}</span>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bundles */}
        <section style={{ padding: '0 80px 64px' }}>
          <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 24 }}>Complete Your Setup</h2>
          <div style={{ display: 'flex', gap: 24 }}>
            {bundles.map(b => (
              <div key={b.name} className="glass-pane" style={{
                flex: 1, borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
                transition: 'transform 0.3s ease',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ height: 180, overflow: 'hidden' }}>
                  <img src={b.img} alt={b.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 2 }}>{b.name}</h4>
                    <p style={{ fontSize: 14, color: 'var(--on-surface-variant)' }}>Bundle & Save</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--on-surface)' }}>{b.price}</div>
                    <button style={{
                      marginTop: 8, background: 'var(--primary)', color: 'var(--on-primary)',
                      border: 'none', padding: '6px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                    }}>Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section style={{ padding: '0 80px 64px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <div>
              <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 4 }}>Community Reviews</h2>
              <p style={{ fontSize: 14, color: 'var(--on-surface-variant)' }}>★ 4.9 from 1,247 verified purchasers</p>
            </div>
            <button className="glass-pane" style={{
              padding: '10px 20px', borderRadius: 9999, border: 'none',
              color: 'var(--primary)', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            }}>Write a Review</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {reviews.map(r => (
              <div key={r.name} className="glass-pane" style={{ padding: 24, borderRadius: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(173,198,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--primary)', fontSize: 20 }}>person</span>
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)' }}>{r.name}</p>
                    <p style={{ fontSize: 11, color: 'var(--on-surface-variant)' }}>{r.date}</p>
                  </div>
                  <div style={{ marginLeft: 'auto', color: '#facc15', fontSize: 14 }}>{'★'.repeat(r.rating)}</div>
                </div>
                <p style={{ fontSize: 14, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{r.comment}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
