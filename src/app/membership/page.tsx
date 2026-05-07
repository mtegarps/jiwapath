'use client'
import { useState, useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { plans, testimonials } from '@/data/dummy'

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10, overflow: 'hidden' }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: '100%', padding: '18px 20px', textAlign: 'left', background: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 14, color: 'var(--text)' }}>{q}</span>
        <span style={{ color: 'var(--gold)', fontSize: 20, transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>+</span>
      </button>
      {open && <div style={{ padding: '0 20px 18px', fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>{a}</div>}
    </div>
  )
}

export default function MembershipPage() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      gsap.fromTo('.mem-hero > *', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.14, ease: 'power3.out', delay: 0.2 })
      gsap.fromTo('.plan-anim', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.plans-section', start: 'top 82%' } })
    }
    init()
  }, [])

  const faqs = [
    { q: 'Apakah bisa cancel kapan saja?', a: 'Ya, kamu bisa cancel berlangganan kapan saja tanpa biaya tambahan. Akses tetap berlaku hingga akhir periode tagihan.' },
    { q: 'Apa yang terjadi setelah trial gratis?', a: 'Setelah 7 hari trial, kamu akan otomatis berlangganan ke paket yang dipilih. Kami akan mengingatkanmu 2 hari sebelum trial berakhir.' },
    { q: 'Bisakah download konten untuk offline?', a: 'Ya, member paket Jiwa dan Transformasi dapat mendownload konten untuk diakses offline melalui aplikasi mobile.' },
    { q: 'Apakah ada diskon untuk pembayaran tahunan?', a: 'Ya! Paket tahunan mendapat diskon 30% dibanding harga bulanan.' },
  ]

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 80 }}>
        <section style={{ padding: '72px 48px 60px', textAlign: 'center', background: 'radial-gradient(ellipse 70% 60% at center,rgba(201,169,110,0.07) 0%,transparent 70%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="mem-hero">
            <div style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>Pilih paketmu</div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,5vw,66px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 16 }}>
              Investasi terbaik<br />untuk <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>dirimu sendiri</em>
            </h1>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, maxWidth: 500, margin: '0 auto 40px' }}>Mulai dengan 7 hari gratis. Tidak perlu kartu kredit. Cancel kapan saja.</p>
            <div style={{ display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['✓ 18.000+ member aktif', '✓ 4.8★ rata-rata ulasan', '✓ Cancel kapan saja', '✓ Konten baru tiap minggu'].map(b => (
                <span key={b} style={{ fontSize: 12, color: 'var(--text2)' }}>{b}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="plans-section" style={{ padding: '64px 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22, maxWidth: 1000, margin: '0 auto' }}>
            {plans.map(plan => (
              <div key={plan.id} className="plan-anim" style={{ opacity: 0, borderRadius: 14, padding: '36px 30px', position: 'relative', border: plan.featured ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.08)', background: plan.featured ? 'linear-gradient(135deg,rgba(201,169,110,0.09) 0%,var(--surface) 60%)' : 'var(--surface)', transition: 'transform 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-8px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none' }}>
                {plan.featured && <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'var(--gold)', color: '#080808', fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', padding: '5px 20px', borderRadius: 20, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>✦ Paling Populer</div>}
                <div style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 20 }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 2, marginBottom: 6 }}>
                  {plan.price > 0 && <span style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--text2)' }}>Rp</span>}
                  <span style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 600, lineHeight: 1 }}>{plan.price === 0 ? '0' : `${Math.floor(plan.price / 1000)}K`}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8 }}>{plan.period}</div>
                {plan.trialDays ? <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 28, fontStyle: 'italic' }}>{plan.trialDays} hari pertama gratis ✦</div> : <div style={{ marginBottom: 28 }} />}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 24 }} />
                <ul style={{ listStyle: 'none', marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {plan.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: f.included ? 'var(--text)' : 'var(--muted)', lineHeight: 1.5 }}>
                      <span style={{ color: f.included ? 'var(--gold)' : 'var(--muted)', fontSize: 9, marginTop: 4, flexShrink: 0 }}>{f.included ? '✦' : '○'}</span>
                      {f.text}
                    </li>
                  ))}
                </ul>
                <Link href="/auth/register" style={{ display: 'block', textAlign: 'center', padding: '14px', borderRadius: 6, fontSize: 13, fontWeight: 500, letterSpacing: '0.06em', ...(plan.featured ? { background: 'var(--gold)', color: '#080808', border: 'none' } : { background: 'transparent', color: 'var(--text)', border: '1px solid rgba(255,255,255,0.15)' }) }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 30, padding: '12px 24px' }}>
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>Hemat 30% dengan pembayaran tahunan</span>
              <Link href="#" style={{ fontSize: 12, color: 'var(--gold)', fontWeight: 500 }}>Lihat paket tahunan →</Link>
            </div>
          </div>
        </section>

        <section style={{ padding: '20px 48px 64px' }}>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, marginBottom: 32, textAlign: 'center' }}>Perbandingan <em style={{ fontStyle: 'italic' }}>Paket</em></h2>
            <div style={{ background: 'var(--surface)', borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', background: 'var(--bg2)', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>Fitur</div>
                {['Penjelajah', 'Jiwa', 'Transformasi'].map(p => <div key={p} style={{ fontSize: 12, fontWeight: 500, textAlign: 'center', color: p === 'Jiwa' ? 'var(--gold)' : 'var(--text)' }}>{p}</div>)}
              </div>
              {[['Konten gratis', '50+', '—', '—'], ['Akses semua konten', '✗', '✓', '✓'], ['Download offline', '✗', '✓', '✓'], ['Live session bulanan', '✗', '✓', '✓'], ['Sesi 1-on-1 coach', '✗', '✗', '2x/bulan'], ['Program personalisasi', '✗', '✗', '✓'], ['Komunitas premium', '✗', '✗', '✓']].map(([feat, free, basic, prem], idx) => (
                <div key={String(feat)} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '14px 24px', borderBottom: idx < 6 ? '1px solid rgba(255,255,255,0.04)' : 'none', alignItems: 'center' }}>
                  <div style={{ fontSize: 13, color: 'var(--text2)' }}>{feat}</div>
                  {[free, basic, prem].map((val, i) => <div key={i} style={{ textAlign: 'center', fontSize: val === '✓' ? 16 : 12, color: val === '✓' ? '#4caf7d' : val === '✗' ? 'var(--muted)' : 'var(--gold)' }}>{val}</div>)}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: '20px 48px 64px', background: 'var(--bg2)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, textAlign: 'center', marginBottom: 40 }}>Apa kata <em style={{ fontStyle: 'italic' }}>member kami</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18, maxWidth: 1000, margin: '0 auto' }}>
            {testimonials.slice(0, 3).map(t => (
              <div key={t.id} style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 24 }}>
                <div style={{ color: 'var(--gold)', fontSize: 11, letterSpacing: 3, marginBottom: 14 }}>{'★'.repeat(t.rating)}</div>
                <p style={{ fontFamily: 'var(--serif)', fontSize: 14, lineHeight: 1.85, color: 'var(--text2)', marginBottom: 18, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{t.avatar}</div>
                  <div><div style={{ fontSize: 12, fontWeight: 500 }}>{t.name}</div><div style={{ fontSize: 11, color: 'var(--text2)' }}>{t.location}</div></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: '64px 48px' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, marginBottom: 36, textAlign: 'center' }}>Pertanyaan <em style={{ fontStyle: 'italic' }}>Umum</em></h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </div>
        </section>

        <section style={{ padding: '80px 48px', textAlign: 'center', background: 'radial-gradient(ellipse 60% 70% at center,rgba(201,169,110,0.07) 0%,transparent 70%)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,4vw,52px)', fontWeight: 300, marginBottom: 16 }}>Mulai hari ini,<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>gratis 7 hari</em></h2>
          <p style={{ fontSize: 14, color: 'var(--text2)', margin: '0 auto 36px', maxWidth: 400, lineHeight: 1.8 }}>Tidak perlu kartu kredit. Cancel kapan saja.</p>
          <Link href="/auth/register" style={{ background: 'var(--gold)', color: '#080808', padding: '15px 40px', borderRadius: 4, fontSize: 14, fontWeight: 500, letterSpacing: '0.08em', display: 'inline-block' }}>Coba Gratis 7 Hari</Link>
        </section>

        <Footer />
      </main>
    </>
  )
}
