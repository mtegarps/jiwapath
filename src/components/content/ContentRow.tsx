'use client'
import { useRef } from 'react'
import { Content } from '@/data/dummy'
import ContentCard from './ContentCard'

interface Props {
  title: string
  eyebrow: string
  contents: Content[]
  showProgress?: boolean
}

export default function ContentRow({ title, eyebrow, contents, showProgress }: Props) {
  const rowRef = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => {
    rowRef.current?.scrollBy({ left: dir * 520, behavior: 'smooth' })
  }

  return (
    <section style={{ padding: '48px 0' }}>
      <div style={{ padding: '0 48px', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>{eyebrow}</div>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400, lineHeight: 1.2 }}
            dangerouslySetInnerHTML={{ __html: title }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['←', -1], ['→', 1]].map(([icon, dir]) => (
            <button key={String(dir)} onClick={() => scroll(Number(dir))} style={{
              width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)',
              color: 'var(--text2)', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s', background: 'transparent',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--gold)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.12)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text2)' }}
            >{icon}</button>
          ))}
        </div>
      </div>

      <div ref={rowRef} style={{
        display: 'flex', gap: 16, padding: '4px 48px 12px',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {contents.map(c => (
          <ContentCard key={c.id} content={c} showProgress={showProgress} />
        ))}
      </div>
    </section>
  )
}
