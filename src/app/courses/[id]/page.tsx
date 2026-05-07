'use client'
import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { allCourses } from '@/data/dummy'
import { useAppStore } from '@/lib/store'
import { formatNumber } from '@/lib/utils'

export default function CourseDetailPage() {
  const { id } = useParams()
  const course = allCourses.find(c => c.id === id)
  const { user } = useAppStore()
  const [enrolled, setEnrolled] = useState(false)
  const [activeTab, setActiveTab] = useState<'episodes' | 'about'>('episodes')

  useEffect(() => {
    if (user?.enrolledCourses.includes(id as string)) setEnrolled(true)
  }, [user, id])

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.fromTo('.course-hero-content > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.1 })
    }
    init()
  }, [])

  if (!course) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text2)', marginBottom: 12 }}>Kursus tidak ditemukan</p>
        <Link href="/courses" style={{ color: 'var(--gold)' }}>← Kembali ke Kursus</Link>
      </div>
    </div>
  )

  const isLocked = course.tier === 'premium' && user?.plan === 'free'

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 80 }}>

        {/* Hero */}
        <section style={{ padding: '60px 48px', background: 'linear-gradient(135deg,#0f0a04 0%,var(--bg) 100%)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 60, alignItems: 'start' }}>
            <div className="course-hero-content">
              <Link href="/courses" style={{ fontSize: 12, color: 'var(--text2)', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 28 }}>
                ← Semua Kursus
              </Link>
              <div style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>{course.categoryLabel}</div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,4vw,52px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 16 }}>{course.title}</h1>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.85, marginBottom: 24, maxWidth: 520 }}>{course.description}</p>

              {/* Meta */}
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 28, fontSize: 13, color: 'var(--text2)' }}>
                <span>⭐ <strong style={{ color: 'var(--text)' }}>{course.rating}</strong> ({formatNumber(course.totalRatings)} ulasan)</span>
                <span>👥 {formatNumber(course.enrolled)} terdaftar</span>
                <span>📚 {course.totalEpisodes} sesi</span>
                <span>⏱ {course.totalDuration} total</span>
              </div>

              {/* Instructor */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
                <span style={{ fontSize: 36 }}>{course.instructorAvatar}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{course.instructor}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>{course.instructorTitle}</div>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {course.tags.map(t => (
                  <span key={t} style={{ fontSize: 11, padding: '4px 12px', borderRadius: 20, background: 'rgba(255,255,255,0.06)', color: 'var(--text2)', letterSpacing: '0.04em' }}>{t}</span>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div style={{ background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 14, padding: 28, position: 'sticky', top: 100 }}>
              <div style={{ fontSize: 64, textAlign: 'center', marginBottom: 20 }}>{course.emoji}</div>
              {isLocked && (
                <div style={{ background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 8, padding: '12px 16px', fontSize: 12, color: 'var(--text2)', marginBottom: 16, textAlign: 'center', lineHeight: 1.6 }}>
                  🔒 Konten ini membutuhkan paket {course.tier}
                </div>
              )}
              <button
                onClick={() => !isLocked && setEnrolled(true)}
                style={{
                  width: '100%', padding: '14px', borderRadius: 6, fontSize: 14, fontWeight: 500,
                  cursor: isLocked ? 'default' : 'pointer', letterSpacing: '0.05em',
                  background: enrolled ? 'rgba(76,175,125,0.15)' : isLocked ? 'rgba(255,255,255,0.08)' : 'var(--gold)',
                  color: enrolled ? '#4caf7d' : isLocked ? 'var(--text2)' : '#080808',
                  border: enrolled ? '1px solid rgba(76,175,125,0.3)' : 'none',
                  marginBottom: 14,
                }}
              >
                {enrolled ? '✓ Terdaftar — Lanjutkan' : isLocked ? '🔒 Upgrade untuk Akses' : 'Daftar Program Ini'}
              </button>
              {isLocked && (
                <Link href="/membership" style={{ display: 'block', width: '100%', padding: '13px', borderRadius: 6, fontSize: 13, fontWeight: 500, textAlign: 'center', background: 'var(--gold)', color: '#080808', marginBottom: 14 }}>
                  Upgrade ke Premium
                </Link>
              )}
              {course.tier !== 'free' && !enrolled && (
                <div style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center' }}>Termasuk dalam paket {course.tier} — cancel kapan saja</div>
              )}
              {enrolled && (
                <Link href={`/player/${course.episodes[0].id}`} style={{ display: 'block', textAlign: 'center', padding: '12px', borderRadius: 6, background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text)', fontSize: 13, marginTop: 10 }}>
                  ▶ Mulai Sesi Pertama
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section style={{ padding: '0 48px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 32 }}>
          {(['episodes', 'about'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '18px 0', fontSize: 13, fontWeight: 500, letterSpacing: '0.04em',
              borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
              color: activeTab === tab ? 'var(--text)' : 'var(--text2)',
              background: 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize',
            }}>
              {tab === 'episodes' ? 'Daftar Sesi' : 'Tentang Kursus'}
            </button>
          ))}
        </section>

        {/* Content */}
        <section style={{ padding: '40px 48px', maxWidth: 860 }}>
          {activeTab === 'episodes' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {course.episodes.map(ep => {
                const epLocked = ep.tier === 'premium' && user?.plan === 'free'
                return (
                  <div key={ep.id} style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '16px 20px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)',
                    background: 'var(--surface)', cursor: 'pointer', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,169,110,0.15)'; (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLDivElement).style.background = 'var(--surface)' }}
                  >
                    <span style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--muted)', width: 28, textAlign: 'right', flexShrink: 0 }}>
                      {String(ep.episodeNumber).padStart(2, '0')}
                    </span>
                    <div style={{ width: 40, height: 40, borderRadius: 6, background: 'linear-gradient(135deg,#1a1408,#0a0a0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                      {ep.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 400, marginBottom: 3 }}>{ep.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text2)' }}>{ep.description}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                      <span style={{ fontSize: 11, color: 'var(--text2)' }}>{ep.type === 'video' ? '▶' : '♪'} {ep.duration}</span>
                      {ep.tier === 'free' && (
                        <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 2, background: 'rgba(255,255,255,0.08)', color: 'var(--text2)' }}>Gratis</span>
                      )}
                      <span style={{ fontSize: 18, color: epLocked ? 'var(--muted)' : 'var(--gold)' }}>
                        {epLocked ? '🔒' : '▶'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 400, marginBottom: 16 }}>Tentang Program Ini</h3>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.9, marginBottom: 28 }}>{course.longDescription}</p>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400, marginBottom: 16 }}>Tentang Instruktur</h3>
              <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                <span style={{ fontSize: 48 }}>{course.instructorAvatar}</span>
                <div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 18, marginBottom: 4 }}>{course.instructor}</div>
                  <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 12 }}>{course.instructorTitle}</div>
                  <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.8 }}>{course.instructorBio}</p>
                </div>
              </div>
            </div>
          )}
        </section>

        <Footer />
      </main>
    </>
  )
}
