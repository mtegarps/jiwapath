'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import ContentCard from '@/components/content/ContentCard'
import { allContent, allCourses, dummyUser } from '@/data/dummy'
import { useAppStore } from '@/lib/store'

export default function DashboardPage() {
  const { isLoggedIn, user } = useAppStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) router.push('/auth/login')
  }, [isLoggedIn, router])

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      gsap.fromTo('.dash-greeting > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.1 })
      gsap.fromTo('.dash-stat', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)', delay: 0.3 })
    }
    init()
  }, [])

  if (!isLoggedIn || !user) return null

  const inProgressContent = user.inProgress
    .map(p => ({ content: allContent.find(c => c.contentId === p.contentId || c.id === p.contentId), progress: p.progress }))
    .filter(p => p.content) as { content: typeof allContent[0]; progress: number }[]

  const savedContent = allContent.filter(c => user.savedContent.includes(c.id))
  const enrolledCourses = allCourses.filter(c => user.enrolledCourses.includes(c.id))
  const completedContent = allContent.filter(c => user.completedContent.includes(c.id))

  // Get in-progress from dummy data
  const continueItems = dummyUser.inProgress.map(p => ({
    content: allContent.find(c => c.id === p.contentId)!,
    progress: p.progress,
  })).filter(x => x.content)

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })

  const planLabel: Record<string, string> = { free: 'Penjelajah', basic: 'Jiwa', premium: 'Transformasi' }
  const planColor: Record<string, string> = { free: 'var(--text2)', basic: '#a09aff', premium: 'var(--gold)' }

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 80 }}>

        {/* Header / Greeting */}
        <section style={{ padding: '48px 48px 36px', background: 'linear-gradient(135deg,#0f0a04 0%,var(--bg) 100%)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'start' }}>
            <div className="dash-greeting">
              <div style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 12 }}>{today}</div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 300, lineHeight: 1.15, marginBottom: 10 }}>
                Selamat datang kembali,<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>{user.name}</em> {user.avatar}
              </h1>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>
                Kamu sudah berlatih <strong style={{ color: 'var(--text)' }}>{user.streak} hari berturut-turut</strong> — terus pertahankan! 🔥
              </p>
            </div>

            {/* Plan badge */}
            <div style={{ background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.15)', borderRadius: 10, padding: '18px 22px', textAlign: 'center', minWidth: 160 }}>
              <div style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Paket aktif</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600, color: planColor[user.plan], marginBottom: 4 }}>
                {planLabel[user.plan]}
              </div>
              {user.plan !== 'premium' && (
                <Link href="/membership" style={{ fontSize: 11, color: 'var(--gold)' }}>Upgrade →</Link>
              )}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 16, marginTop: 36 }}>
            {[
              { icon: '🔥', num: user.streak, label: 'Hari streak' },
              { icon: '⏱', num: `${user.totalMinutes}m`, label: 'Total waktu belajar' },
              { icon: '✅', num: user.completedContent.length, label: 'Konten selesai' },
              { icon: '📚', num: user.enrolledCourses.length, label: 'Kursus aktif' },
            ].map(s => (
              <div key={s.label} className="dash-stat" style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, padding: '18px 22px', flex: 1, opacity: 0 }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 600, color: 'var(--gold)', lineHeight: 1, marginBottom: 4 }}>{s.num}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Continue watching */}
        <section style={{ padding: '40px 48px 0' }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Lanjutkan</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 400 }}>Di Mana Kamu Berhenti</h2>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            {continueItems.map(({ content, progress }) => (
              <ContentCard key={content.id} content={content} progress={progress} showProgress />
            ))}
          </div>
        </section>

        {/* Enrolled courses */}
        <section style={{ padding: '40px 48px 0' }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Program kamu</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 400 }}>Kursus Aktif</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {enrolledCourses.map(course => {
              const completedEps = Math.floor(course.totalEpisodes * 0.3)
              return (
                <Link key={course.id} href={`/courses/${course.id}`} style={{ display: 'flex', gap: 20, padding: '20px 24px', background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s', textDecoration: 'none' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(201,169,110,0.2)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.06)' }}
                >
                  <span style={{ fontSize: 44, flexShrink: 0 }}>{course.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 400, marginBottom: 4 }}>{course.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 14 }}>{course.instructor} · {course.totalEpisodes} sesi</div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text2)', marginBottom: 6 }}>
                        <span>{completedEps} dari {course.totalEpisodes} sesi selesai</span>
                        <span>{Math.round((completedEps / course.totalEpisodes) * 100)}%</span>
                      </div>
                      <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 2 }}>
                        <div style={{ height: '100%', width: `${(completedEps / course.totalEpisodes) * 100}%`, background: 'var(--gold)', borderRadius: 2 }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--gold)', fontSize: 18 }}>→</div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Mood Journal */}
        <section style={{ padding: '40px 48px 0' }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Refleksi harian</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 400 }}>Jurnal Terakhir</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {dummyUser.journalEntries.slice(0, 4).map(entry => (
              <div key={entry.date} style={{ display: 'flex', gap: 16, padding: '16px 20px', background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, alignItems: 'center' }}>
                <div style={{ fontSize: 24, flexShrink: 0 }}>
                  {['😔', '😐', '🙂', '😊', '🤩'][entry.mood - 1]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>{new Date(entry.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6 }}>{entry.text}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <button style={{ background: 'transparent', border: '1px solid rgba(201,169,110,0.2)', color: 'var(--gold)', padding: '10px 22px', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}>
              + Tulis entri baru
            </button>
          </div>
        </section>

        {/* Saved content */}
        {savedContent.length > 0 && (
          <section style={{ padding: '40px 48px 0' }}>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Koleksimu</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 400 }}>Konten Tersimpan</h2>
            </div>
            <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 12, scrollbarWidth: 'none' }}>
              {savedContent.map(c => <ContentCard key={c.id} content={c} />)}
            </div>
          </section>
        )}

        {/* Weekly progress */}
        <section style={{ padding: '40px 48px 60px' }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 10 }}>Minggu ini</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 400 }}>Aktivitas Mingguan</h2>
          </div>
          <div style={{ background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 28 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 100 }}>
              {[
                { day: 'Sen', minutes: 30 },
                { day: 'Sel', minutes: 45 },
                { day: 'Rab', minutes: 15 },
                { day: 'Kam', minutes: 60 },
                { day: 'Jum', minutes: 20 },
                { day: 'Sab', minutes: 0 },
                { day: 'Min', minutes: 35 },
              ].map(({ day, minutes }) => (
                <div key={day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: '100%', background: minutes > 0 ? 'var(--gold)' : 'rgba(255,255,255,0.06)', borderRadius: '3px 3px 0 0', height: `${(minutes / 60) * 80}px`, minHeight: minutes > 0 ? 4 : 0, opacity: day === 'Min' ? 1 : minutes > 0 ? 0.75 : 1, transition: 'all 0.3s' }} />
                  <div style={{ fontSize: 10, color: 'var(--text2)', letterSpacing: '0.04em' }}>{day}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 24, fontSize: 12, color: 'var(--text2)' }}>
              <span>⏱ Total minggu ini: <strong style={{ color: 'var(--text)' }}>205 menit</strong></span>
              <span>🎯 Target: <strong style={{ color: 'var(--text)' }}>210 menit</strong></span>
              <span>📈 vs minggu lalu: <strong style={{ color: '#4caf7d' }}>+18%</strong></span>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
