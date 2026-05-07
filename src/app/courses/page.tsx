'use client'
import { useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CourseCard from '@/components/content/CourseCard'
import { allCourses, instructors } from '@/data/dummy'

export default function CoursesPage() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      gsap.fromTo('.courses-hero', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' })
      gsap.fromTo('.course-card-anim', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.courses-grid', start: 'top 85%' }
      })
      gsap.fromTo('.instructor-card', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.instructors-grid', start: 'top 85%' }
      })
    }
    init()
  }, [])

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 80 }}>

        {/* Hero */}
        <section style={{ padding: '64px 48px 52px', background: 'linear-gradient(to bottom,var(--bg2) 0%,var(--bg) 100%)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="courses-hero" style={{ opacity: 0, fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>Program terstruktur</div>
          <h1 className="courses-hero" style={{ opacity: 0, fontFamily: 'var(--serif)', fontSize: 'clamp(32px,4.5vw,58px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 16, maxWidth: 640 }}>
            Kursus & Seri<br /><em style={{ fontStyle: 'italic' }}>Transformasi Diri</em>
          </h1>
          <p className="courses-hero" style={{ opacity: 0, fontSize: 14, color: 'var(--text2)', lineHeight: 1.9, maxWidth: 520 }}>
            Program learning yang dirancang secara sistematis oleh para ahli, membawa kamu dari nol menuju perubahan nyata yang berkelanjutan.
          </p>

          {/* Stats */}
          <div className="courses-hero" style={{ opacity: 0, display: 'flex', gap: 36, marginTop: 36 }}>
            {[['12+', 'Program aktif'], ['3', 'Instruktur bersertifikat'], ['37K+', 'Total enrollment']].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 600, color: 'var(--gold)' }}>{num}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Courses grid */}
        <section style={{ padding: '56px 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 32 }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400 }}>Semua <em style={{ fontStyle: 'italic' }}>Program</em></h2>
          </div>
          <div className="courses-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 24 }}>
            {allCourses.map(course => (
              <div key={course.id} className="course-card-anim" style={{ opacity: 0 }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </section>

        {/* Instructors */}
        <section style={{ padding: '56px 48px', background: 'var(--bg2)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>Tim pengajar</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 32, fontWeight: 400 }}>Instruktur <em style={{ fontStyle: 'italic' }}>Berpengalaman</em></h2>
          </div>
          <div className="instructors-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {instructors.map(ins => (
              <div key={ins.id} className="instructor-card" style={{ opacity: 0, background: 'var(--surface)', borderRadius: 12, padding: 28, border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,169,110,0.2)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.transform = 'none' }}
              >
                <div style={{ fontSize: 52, marginBottom: 16 }}>{ins.avatar}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400, marginBottom: 4 }}>{ins.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 14, letterSpacing: '0.04em' }}>{ins.title}</div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 18 }}>{ins.bio}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {ins.specialties.map(s => (
                    <span key={s} style={{ fontSize: 10, padding: '3px 10px', borderRadius: 20, background: 'rgba(201,169,110,0.1)', color: 'var(--gold)', letterSpacing: '0.06em' }}>{s}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 20, marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 11, color: 'var(--text2)' }}>
                  <span>📚 {ins.totalContent} konten</span>
                  <span>👥 {(ins.followers / 1000).toFixed(1)}K follower</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
