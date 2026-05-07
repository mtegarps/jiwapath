'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContentRow from '@/components/content/ContentRow'
import { allContent, testimonials, plans } from '@/data/dummy'

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let gsap: any, ScrollTrigger: any
    const init = async () => {
      const g = await import('gsap')
      const st = await import('gsap/ScrollTrigger')
      gsap = g.gsap
      ScrollTrigger = st.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)

      // Hero entrance
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo('#h-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo('#h-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.5')
        .fromTo('#h-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.6')
        .fromTo('#h-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .fromTo('#h-ctas', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.5')
        .fromTo('#h-stats', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .fromTo('#h-visual', { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, '-=0.8')

      // Floating hero visual
      gsap.to('#h-visual', { y: -14, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })

      // ScrollTrigger reveals
      document.querySelectorAll('.sr').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        })
      })

      // Plan cards stagger
      gsap.fromTo('.plan-card-anim', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.plans-grid', start: 'top 82%' }
      })

      // Testimonials stagger
      gsap.fromTo('.testi-anim', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.testi-grid', start: 'top 85%' }
      })
    }
    init()
  }, [])

  const featured = allContent.filter(c => c.featured)
  const popular = allContent.slice(0, 7)
  const audio = allContent.filter(c => c.type === 'audio')

  const marqueeItems = ['Inner Child Healing', 'Shadow Work', 'Breathwork', 'Guided Meditation', 'Emotional Intelligence', 'Spiritual Awakening', 'Trauma Release', 'Mindfulness', 'Self-Compassion', 'Manifestasi']

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh' }}>

        {/* ── HERO ── */}
        <section style={{
          position: 'relative', minHeight: '100vh',
          display: 'flex', alignItems: 'center', padding: '0 48px',
          overflow: 'hidden',
        }}>
          {/* Backgrounds */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 60% 40%, #1a1408 0%, #080808 70%)' }} />
          <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'linear-gradient(rgba(201,169,110,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(201,169,110,.6) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
          <div style={{ position: 'absolute', right: '-5%', top: '10%', width: '55%', height: '80%', background: 'radial-gradient(ellipse at center,rgba(201,169,110,.07) 0%,transparent 70%)', filter: 'blur(40px)' }} />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '52%' }}>
            <div id="h-eyebrow" style={{ opacity: 0, display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 28 }}>
              <span style={{ width: 32, height: 1, background: 'var(--gold)', display: 'inline-block' }} />
              Transformasi dari dalam
            </div>
            <h1 id="h-title" style={{ opacity: 0, fontFamily: 'var(--serif)', fontSize: 'clamp(44px,5.5vw,76px)', fontWeight: 300, lineHeight: 1.08, letterSpacing: '-0.01em', marginBottom: 8 }}>
              Temukan <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>kedamaian</em><br />dalam dirimu
            </h1>
            <p id="h-sub" style={{ opacity: 0, fontFamily: 'var(--serif)', fontSize: 'clamp(22px,2.5vw,36px)', fontWeight: 300, color: 'var(--text2)', fontStyle: 'italic', marginBottom: 24 }}>
              Perjalanan spiritual &amp; emosional
            </p>
            <p id="h-desc" style={{ opacity: 0, fontSize: 14, lineHeight: 1.9, color: 'var(--text2)', maxWidth: 420, marginBottom: 36, fontWeight: 300 }}>
              Ribuan konten video &amp; audio untuk memperdalam kesadaran diri, menyembuhkan luka batin, dan menumbuhkan ketenangan jiwa yang sejati.
            </p>
            <div id="h-ctas" style={{ opacity: 0, display: 'flex', gap: 14, alignItems: 'center', marginBottom: 48 }}>
              <Link href="/auth/register" style={{
                background: 'var(--gold)', color: '#080808', padding: '14px 32px', borderRadius: 3,
                fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 8,
                transition: 'all 0.3s',
              }}>▶ Mulai Perjalanan</Link>
              <Link href="/explore" style={{
                background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.15)',
                padding: '13px 28px', borderRadius: 3, fontSize: 13, transition: 'all 0.25s',
              }}>Lihat Konten Gratis</Link>
            </div>
            <div id="h-stats" style={{ opacity: 0, display: 'flex', gap: 40 }}>
              {[['2.4K+', 'Konten tersedia'], ['18K', 'Member aktif'], ['96%', 'Merasa terbantu']].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 600, color: 'var(--gold)' }}>{num}</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)', letterSpacing: '0.04em', marginTop: 3 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div id="h-visual" ref={heroRef} style={{ opacity: 0, position: 'absolute', right: '6%', top: '50%', transform: 'translateY(-50%)', width: '38%', maxWidth: 460 }}>
            <div style={{ position: 'relative', height: 460 }}>
              {/* Back card */}
              <div style={{ position: 'absolute', left: 0, top: 0, width: '60%', height: '65%', borderRadius: 12, background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', opacity: 0.6, transform: 'rotate(-5deg)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 72, opacity: 0.15 }}>🧘</span>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, background: 'linear-gradient(to top,rgba(8,8,8,0.9),transparent)' }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Meditasi</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 14 }}>Mindfulness Dasar</div>
                </div>
              </div>
              {/* Main card */}
              <div style={{ position: 'absolute', right: 0, bottom: 0, width: '74%', height: '80%', borderRadius: 12, background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.15)', boxShadow: '0 40px 80px rgba(0,0,0,0.7)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 100, opacity: 0.12 }}>🌙</span>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(8,8,8,0.92) 0%,transparent 50%)' }} />
                {/* Play btn */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 56, height: 56, borderRadius: '50%', background: 'rgba(201,169,110,0.2)', border: '1px solid rgba(201,169,110,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)', cursor: 'pointer' }}>
                  <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '18px solid var(--gold)', marginLeft: 4 }} />
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 22px' }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>Featured · Premium</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Menyembuhkan Inner Child</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)' }}>72 menit · Seri 8 bagian</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ position: 'absolute', bottom: 32, left: 48, display: 'flex', alignItems: 'center', gap: 12, fontSize: 10, letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            <span style={{ width: 40, height: 1, background: 'var(--muted)', display: 'inline-block' }} />
            Scroll untuk explore
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div style={{ padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div ref={marqueeRef} style={{ display: 'flex', gap: 48, whiteSpace: 'nowrap', animation: 'marquee 28s linear infinite' }}>
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} style={{ fontFamily: 'var(--serif)', fontSize: 13, color: 'var(--muted)', letterSpacing: '0.1em', fontStyle: 'italic', display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gold)', opacity: 0.5, display: 'inline-block' }} />
                {item}
              </span>
            ))}
          </div>
          <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
        </div>

        {/* ── CONTENT ROWS ── */}
        <ContentRow title='Konten <em style="font-style:italic;color:var(--text2)">Terpopuler</em>' eyebrow="Paling banyak ditonton" contents={popular} showProgress />
        <ContentRow title='Meditasi &amp; <em style="font-style:italic;color:var(--text2)">Audio Healing</em>' eyebrow="Dengarkan kapan saja" contents={audio} />

        {/* ── FEATURED PROGRAM ── */}
        <section style={{ padding: '80px 48px', background: 'linear-gradient(to bottom,var(--bg) 0%,var(--bg2) 50%,var(--bg) 100%)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 64, alignItems: 'center' }}>
            <div className="sr">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 24 }}>
                ✦ Program Pilihan Bulan Ini
              </div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(34px,4vw,56px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 20 }}>
                Perjalanan<br /><em style={{ fontStyle: 'italic' }}>30 Hari</em><br />Inner Peace
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--text2)', marginBottom: 28, maxWidth: 480 }}>
                Program terstruktur yang memandu kamu melepaskan kecemasan, membangun kesadaran diri yang mendalam, dan menciptakan kehidupan yang benar-benar bermakna — satu langkah setiap hari.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
                <span style={{ fontSize: 28 }}>🌸</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>Rina Sari Dewi</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>Trauma Healing Coach · Psikolog Transpersonal</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link href="/courses/course001" style={{ background: 'var(--gold)', color: '#080808', padding: '13px 28px', borderRadius: 3, fontSize: 13, fontWeight: 500, letterSpacing: '0.06em' }}>
                  Mulai Program
                </Link>
                <Link href="/courses/course001" style={{ background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.15)', padding: '12px 24px', borderRadius: 3, fontSize: 13 }}>
                  Preview gratis
                </Link>
              </div>
            </div>

            {/* Module list */}
            <div className="sr" style={{ background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.12)', borderRadius: 14, padding: 28 }}>
              <div style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 20 }}>Isi program</div>
              {[
                ['01', 'Kenali Dirimu Saat Ini', 'Video · 24 menit', false],
                ['02', 'Meditasi Akar — Grounding', 'Audio · 18 menit', false],
                ['03', 'Memahami Pola Pikir Lama', 'Video · 31 menit', true],
                ['04', 'Breathwork: Lepaskan Beban', 'Audio · 22 menit', true],
                ['05', 'Surat Untuk Inner Child', 'Workshop · 45 menit', true],
              ].map(([num, title, meta, locked]) => (
                <div key={String(num)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 10px', margin: '0 -10px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', borderRadius: 6, transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)'}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                >
                  <span style={{ fontFamily: 'var(--serif)', fontSize: 13, color: 'var(--muted)', width: 22, textAlign: 'right', flexShrink: 0 }}>{num}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, marginBottom: 2 }}>{String(title)}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>{String(meta)}</div>
                  </div>
                  <span style={{ fontSize: 15, color: locked ? 'var(--muted)' : 'var(--gold)' }}>{locked ? '🔒' : '▶'}</span>
                </div>
              ))}
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 11, color: 'var(--text2)' }}>
                +25 sesi lainnya untuk member Premium
              </div>
            </div>
          </div>
        </section>

        {/* ── MEMBERSHIP PLANS ── */}
        <section style={{ padding: '80px 48px' }}>
          <div className="sr" style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Pilih jalanmu</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 400 }}>
              Paket <em style={{ fontStyle: 'italic' }}>Membership</em>
            </h2>
          </div>
          <div className="plans-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {plans.map((plan) => (
              <div key={plan.id} className="plan-card-anim" style={{
                borderRadius: 12, padding: '32px 28px', position: 'relative',
                border: plan.featured ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.08)',
                background: plan.featured ? 'linear-gradient(135deg,rgba(201,169,110,0.08) 0%,var(--surface) 60%)' : 'var(--surface)',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none' }}
              >
                {plan.featured && (
                  <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)', background: 'var(--gold)', color: '#080808', fontSize: 9, fontWeight: 500, letterSpacing: '0.12em', padding: '4px 18px', borderRadius: 20, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Paling populer
                  </div>
                )}
                <div style={{ fontSize: 11, letterSpacing: '0.15em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 16 }}>{plan.name}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 44, fontWeight: 600, lineHeight: 1, marginBottom: 4 }}>
                  <sup style={{ fontSize: 18, verticalAlign: 'top', marginTop: 8, display: 'inline-block' }}>
                    {plan.price > 0 ? 'Rp' : ''}
                  </sup>
                  {plan.price === 0 ? '0' : plan.price >= 1000 ? `${plan.price / 1000}K` : plan.price}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 24 }}>{plan.period}</div>
                <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 22 }} />
                <ul style={{ listStyle: 'none', marginBottom: 28 }}>
                  {plan.features.map((f, i) => (
                    <li key={i} style={{ fontSize: 13, color: f.included ? 'var(--text2)' : 'var(--muted)', padding: '6px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ color: f.included ? 'var(--gold)' : 'var(--muted)', fontSize: 8, flexShrink: 0 }}>✦</span>
                      {f.text}
                    </li>
                  ))}
                </ul>
                <Link href={plan.price === 0 ? '/auth/register' : '/membership'} style={{
                  display: 'block', width: '100%', padding: '13px', borderRadius: 4, textAlign: 'center',
                  fontSize: 13, letterSpacing: '0.05em', transition: 'all 0.25s',
                  ...(plan.featured
                    ? { background: 'var(--gold)', color: '#080808', fontWeight: 500, border: 'none' }
                    : { background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.15)' }),
                }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section style={{ padding: '80px 48px', background: 'linear-gradient(to bottom,var(--bg) 0%,var(--bg2) 100%)' }}>
          <div className="sr" style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Cerita nyata</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,3vw,42px)', fontWeight: 400 }}>Apa kata <em style={{ fontStyle: 'italic' }}>mereka</em></h2>
          </div>
          <div className="testi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="testi-anim" style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 28 }}>
                <div style={{ color: 'var(--gold)', fontSize: 12, letterSpacing: 2, marginBottom: 16 }}>{'★'.repeat(t.rating)}</div>
                <p style={{ fontFamily: 'var(--serif)', fontSize: 15, lineHeight: 1.85, color: 'var(--text2)', marginBottom: 20, fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>{t.location} · Member {t.memberSince}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOTTOM CTA ── */}
        <section style={{ padding: '100px 48px', textAlign: 'center', background: 'radial-gradient(ellipse 70% 80% at center,rgba(201,169,110,0.06) 0%,transparent 70%)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="sr" style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 20 }}>Mulai hari ini</div>
          <h2 className="sr" style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(34px,5vw,64px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 16 }}>
            Perjalananmu<br />menuju jiwa yang <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>utuh</em>
          </h2>
          <p className="sr" style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 40, maxWidth: 460, margin: '0 auto 40px', lineHeight: 1.9 }}>
            Bergabunglah bersama 18.000+ jiwa yang sudah memilih untuk tumbuh, sembuh, dan berkembang setiap harinya.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 16 }}>
            <Link href="/auth/register" style={{ background: 'var(--gold)', color: '#080808', padding: '14px 32px', borderRadius: 3, fontSize: 13, fontWeight: 500, letterSpacing: '0.08em' }}>
              Mulai 7 Hari Gratis
            </Link>
            <Link href="/explore" style={{ background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.15)', padding: '13px 28px', borderRadius: 3, fontSize: 13 }}>
              Lihat semua konten
            </Link>
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Tidak perlu kartu kredit · Cancel kapan saja</div>
        </section>

        <Footer />
      </main>
    </>
  )
}
