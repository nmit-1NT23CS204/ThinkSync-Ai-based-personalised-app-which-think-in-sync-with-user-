import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const picks = [
  {
    name: 'Split-Core Ultra X Mechanical Keyboard',
    price: '$249', oldPrice: '$299', match: '98%',
    tag: 'TOP PICK', color: 'var(--primary)',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk63hEPdBpRU7tQyw_noUqcUF5Ak84_XZVezvsOybfKjqTsmTVbvFzzD-e4xbQAjpbwg0OVaAiVhmrR4hyCA2grceUzla8P6Ujrtby_Egx3Yxr2qDaHuJiWsxHQ46tZeYB3JO9vEFo3rjAKQIWC_xlGhjYKsvIjoSMvWmUouChlFPoO-UiW-jmLVK7DfP2NPwiVk3C0Q3nM-Ws299AjE7ztmTBYUJcs50ZCHYjMKsSBJYPVvyjJTabag',
  },
  {
    name: 'Vertical Nexus 5 Ergonomic Mouse',
    price: '$129', oldPrice: '$159', match: '94%',
    tag: 'TRENDING',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1LRg-9XifvS1NMSR0L5HrkhuwTmh4puJd8aaSluCMDbDu9OoLG_xOrRpmAbMK4xNnmkWgDIQvlIjxkGWFcoNJpyoQZoKR1jWs1XXZUPxyZyc1V7oluZ5Nfs_nOzSofaeFApK41Pd3COePyrufLkoKhIq3GlVmVFzCJZDK_YX4sQqkahzBrrhcWdQD9R9llis84etb_F0KA9lsQ2pkwwQ1zj0scQmOIZzXIh23uxgD_7k1RHKmpnLC0A',
  },
  {
    name: 'Titan Flex Premium Monitor Arm',
    price: '$180', oldPrice: '$220', match: '89%',
    tag: 'NEW',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc_0OpAMdeRCyJ_l9M6DJgIjKux-oJyGpFA_85syq02mGe8Brd10Rj6iPyVm_4V_Ue5wmQAl3Acz2DNbO0k0Pj0Syy9QhrSgg9qEKcfMiFE4LmRg0Ru0c38DygYugypHRf3TWsTczoIZNqXBlxa3G0CUhvRtMfdh0oYmtwtB4p5_Vj8sXE2ZBvaXzhTV-UMH5TQc08vX5VJ6X92SjS5Sfz6oh22EDZnBX-qsj28E3JD2s1Z4wO5A2mKQ',
  },
]

const drops = [
  {
    name: 'Zenith Flow ANC Headphones', price: '$349', drop: '$100 OFF',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlv_CVOMMno4yyp-YDN9J6mCVUbZjSgNjC6ihLnM0SILkZh2--Vm30RnThvKcik55Uxq0fpJHkggJ_P0yam2dG9uvrSbSvHpTISZPeEyabKioZMXPKsvAzL0sQdElgUMg6epEtcJqiIjirfOnvpsvw9AQx4MI4XA8alXEfIDPgBwuWrlCythxQdG1C9lFtAS2Hf3Q2jTKy0upYAN_XnfwjzV2Gr1AL-UHdOC7aGAAQeiWQrzi9oSAd8Q',
  },
  { name: 'Crystal Clear 4K Webcam', price: '$89', drop: '$40 OFF', img: picks[0].img },
  { name: 'RGB Wrist Rest Pro', price: '$39', drop: '$20 OFF', img: picks[1].img },
  { name: 'Cable Management Kit Elite', price: '$25', drop: '$15 OFF', img: picks[2].img },
]

function ProductCard({ product }) {
  return (
    <Link to="/shop/product" style={{ textDecoration: 'none' }}>
      <div className="glass-pane" style={{
        borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
      }}
        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <div style={{ position: 'relative', height: 240 }}>
          <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          {product.tag && (
            <div style={{
              position: 'absolute', top: 12, left: 12,
              background: product.color || 'var(--tertiary)', color: product.color ? 'var(--on-primary)' : 'var(--on-tertiary)',
              padding: '4px 10px', borderRadius: 8, fontSize: 10, fontWeight: 700,
            }}>{product.tag}</div>
          )}
          {product.match && (
            <div className="glass-pane" style={{
              position: 'absolute', top: 12, right: 12,
              padding: '4px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700, color: 'var(--primary)',
            }}>{product.match} MATCH</div>
          )}
        </div>
        <div style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 12 }}>{product.name}</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--on-surface)' }}>{product.price}</span>
              {product.oldPrice && <span style={{ fontSize: 14, color: 'var(--on-surface-variant)', textDecoration: 'line-through', marginLeft: 8 }}>{product.oldPrice}</span>}
            </div>
            <button style={{
              background: 'var(--primary)', color: 'var(--on-primary)',
              border: 'none', padding: 10, borderRadius: 10, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add_shopping_cart</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function Shop() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ paddingTop: 80, flex: 1 }}>

        {/* Hero Banner */}
        <section style={{
          position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, #002e6a, #311400)',
          padding: '80px 80px',
        }}>
          {[...Array(4)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: `${120 + i * 40}px`, height: `${120 + i * 40}px`,
              borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)',
              top: `${10 + i * 8}%`, right: `${5 + i * 4}%`,
            }} />
          ))}
          <div style={{ position: 'relative', zIndex: 10, maxWidth: 640 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 8 }}>AI-Powered Recommendations</p>
            <h1 className="text-display-lg" style={{ color: 'white', marginBottom: 24, lineHeight: 1.1 }}>
              Your Perfect<br />
              <span style={{ color: 'var(--primary)' }}>Developer Setup</span>
            </h1>
            <p style={{ fontSize: 18, color: 'rgba(218,226,253,0.8)', marginBottom: 40, lineHeight: 1.7 }}>
              Curated based on your coding habits, posture data, and community insights. 98% match accuracy.
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              <button style={{
                background: 'var(--primary)', color: 'var(--on-primary)',
                padding: '16px 32px', borderRadius: 9999, border: 'none',
                fontSize: 14, fontWeight: 700, cursor: 'pointer',
              }}>Shop My Picks</button>
              <button className="glass-pane" style={{
                padding: '16px 32px', borderRadius: 9999, border: 'none',
                fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', cursor: 'pointer',
              }}>View All</button>
            </div>
          </div>
        </section>

        {/* Picked for You */}
        <section style={{ padding: '64px 80px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <div>
              <p style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', marginBottom: 4 }}>98% Match</p>
              <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Picked for You</h2>
            </div>
            <a href="#" style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>See all 48 picks →</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
            {picks.map(p => <ProductCard key={p.name} product={p} />)}
          </div>
        </section>

        {/* Complete Your Setup Bundle */}
        <section style={{ padding: '0 80px 64px' }}>
          <div className="glass-pane-heavy" style={{
            borderRadius: 24, padding: 40,
            background: 'linear-gradient(135deg, rgba(0,46,106,0.4), rgba(49,20,0,0.3))',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 40,
          }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 600, color: 'var(--tertiary)', textTransform: 'uppercase', marginBottom: 8 }}>Bundle Deal</p>
              <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: 16 }}>Complete Your Setup</h2>
              <p style={{ fontSize: 16, color: 'var(--on-surface-variant)', marginBottom: 32, lineHeight: 1.7 }}>
                Get the full ergonomic developer experience. Save $180 when you bundle our top 4 picks.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 40, fontWeight: 800, color: 'var(--on-surface)' }}>$627</div>
                  <div style={{ fontSize: 14, color: 'var(--on-surface-variant)', textDecoration: 'line-through' }}>Was $807</div>
                </div>
                <div className="glass-pane" style={{ padding: '4px 12px', borderRadius: 8, color: 'var(--tertiary)', fontWeight: 700, fontSize: 13 }}>
                  SAVE $180
                </div>
                <button style={{
                  background: 'var(--tertiary)', color: 'var(--on-tertiary)',
                  padding: '16px 32px', borderRadius: 9999, border: 'none',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                }}>Add Bundle to Cart</button>
              </div>
            </div>
            <div style={{ display: 'flex', gap: -16 }}>
              {picks.map((p, i) => (
                <div key={p.name} style={{
                  width: 80, height: 80, borderRadius: 16, overflow: 'hidden',
                  border: '2px solid rgba(255,255,255,0.1)',
                  marginLeft: i > 0 ? -16 : 0, position: 'relative', zIndex: picks.length - i,
                }}>
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Price Drops */}
        <section style={{ padding: '0 80px 64px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="material-symbols-outlined ms-fill" style={{ color: 'var(--tertiary)' }}>trending_down</span>
              <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)' }}>Price Drops</h2>
            </div>
            <div className="glass-pane" style={{ padding: '6px 16px', borderRadius: 9999, fontSize: 12, fontWeight: 700, color: 'var(--tertiary)' }}>
              LIMITED TIME
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {drops.map(d => (
              <div key={d.name} className="glass-pane" style={{
                borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
                transition: 'transform 0.3s ease',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ height: 140, overflow: 'hidden' }}>
                  <img src={d.img} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
                </div>
                <div style={{ padding: 16 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 8 }}>{d.name}</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--on-surface)' }}>{d.price}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, background: 'rgba(255,183,134,0.2)', color: 'var(--tertiary)', padding: '2px 8px', borderRadius: 6 }}>{d.drop}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
