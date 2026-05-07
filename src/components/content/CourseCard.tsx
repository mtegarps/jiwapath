import Link from 'next/link'
import { Course } from '@/data/dummy'
import { formatNumber } from '@/lib/utils'

export default function CourseCard({ course }: { course: Course }) {
  const tierColors: Record<string, { bg: string; color: string }> = {
    free: { bg: 'rgba(255,255,255,0.08)', color: 'var(--text2)' },
    basic: { bg: 'rgba(124,111,255,0.15)', color: '#a09aff' },
    premium: { bg: 'rgba(201,169,110,0.15)', color: 'var(--gold)' },
  }
  const tc = tierColors[course.tier]

  return (
    <Link href={`/courses/${course.id}`} style={{ textDecoration: 'none' }}>
      <div style={{
        borderRadius: 12, overflow: 'hidden',
        background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.06)',
        cursor: 'pointer', transition: 'all 0.3s ease',
      }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.transform = 'translateY(-4px)'
          el.style.boxShadow = '0 24px 60px rgba(0,0,0,0.5)'
          el.style.borderColor = 'rgba(201,169,110,0.2)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.transform = 'none'
          el.style.boxShadow = 'none'
          el.style.borderColor = 'rgba(255,255,255,0.06)'
        }}
      >
        {/* Header */}
        <div style={{
          height: 180, background: 'linear-gradient(135deg,#1a1408,#0d0d0d)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 12, position: 'relative',
        }}>
          <span style={{ fontSize: 64 }}>{course.emoji}</span>
          {course.featured && (
            <div style={{
              position: 'absolute', top: 14, left: 14,
              background: 'var(--gold)', color: '#080808',
              fontSize: 9, fontWeight: 500, letterSpacing: '0.12em',
              padding: '3px 10px', borderRadius: 20, textTransform: 'uppercase',
            }}>Featured</div>
          )}
          <div style={{
            position: 'absolute', top: 14, right: 14,
            fontSize: 9, letterSpacing: '0.1em', padding: '3px 10px',
            borderRadius: 3, textTransform: 'uppercase', background: tc.bg, color: tc.color,
          }}>
            {course.tier === 'free' ? 'Gratis' : course.tier === 'basic' ? 'Basic' : 'Premium'}
          </div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,transparent 50%,rgba(8,8,8,0.6) 100%)' }} />
        </div>

        {/* Body */}
        <div style={{ padding: '20px 22px 22px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.15em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
            {course.categoryLabel}
          </div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400, lineHeight: 1.25, marginBottom: 8 }}>
            {course.title}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16 }}>
            {course.description}
          </div>

          {/* Instructor */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span style={{ fontSize: 20 }}>{course.instructorAvatar}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 500 }}>{course.instructor}</div>
              <div style={{ fontSize: 11, color: 'var(--text2)' }}>{course.instructorTitle.split('·')[0].trim()}</div>
            </div>
          </div>

          {/* Meta */}
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ fontSize: 11, color: 'var(--text2)' }}>📚 {course.totalEpisodes} sesi</span>
            <span style={{ fontSize: 11, color: 'var(--text2)' }}>⏱ {course.totalDuration}</span>
            <span style={{ fontSize: 11, color: 'var(--text2)' }}>⭐ {course.rating}</span>
            <span style={{ fontSize: 11, color: 'var(--text2)' }}>👥 {formatNumber(course.enrolled)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
