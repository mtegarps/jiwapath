'use client'
import Link from 'next/link'
import { Content } from '@/data/dummy'
import { useAppStore } from '@/lib/store'
import { formatNumber } from '@/lib/utils'

interface Props { content: Content; progress?: number; showProgress?: boolean }

export default function ContentCard({ content, progress, showProgress }: Props) {
  const { user, toggleSaved } = useAppStore()
  const isSaved = user?.savedContent.includes(content.id)
  const isCompleted = user?.completedContent.includes(content.id)
  const userProgress = progress ?? user?.inProgress.find(p => p.contentId === content.id)?.progress

  const tierColors: Record<string, { bg: string; color: string }> = {
    free: { bg: 'rgba(255,255,255,0.08)', color: 'var(--text2)' },
    basic: { bg: 'rgba(124,111,255,0.15)', color: '#a09aff' },
    premium: { bg: 'rgba(201,169,110,0.15)', color: 'var(--gold)' },
  }
  const tc = tierColors[content.tier]

  return (
    <div style={{
      flexShrink: 0, width: 240, borderRadius: 10, overflow: 'hidden',
      background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.05)',
      cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.25,0.1,0.25,1)',
      position: 'relative',
    }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'scale(1.04) translateY(-4px)'
        el.style.boxShadow = '0 20px 50px rgba(0,0,0,0.6)'
        el.style.borderColor = 'rgba(201,169,110,0.2)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'none'
        el.style.boxShadow = 'none'
        el.style.borderColor = 'rgba(255,255,255,0.05)'
      }}
    >
      <Link href={`/player/${content.id}`}>
        {/* Thumb */}
        <div style={{
          height: 148, background: 'linear-gradient(135deg,#1a1408,#0d0d0d)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 56, position: 'relative',
        }}>
          {content.emoji}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,transparent 40%,rgba(8,8,8,0.7) 100%)' }} />
          {isCompleted && (
            <div style={{
              position: 'absolute', top: 10, right: 10,
              background: 'rgba(76,175,125,0.9)', borderRadius: '50%',
              width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13,
            }}>✓</div>
          )}
          <div style={{
            position: 'absolute', bottom: 10, left: 12,
            background: 'rgba(8,8,8,0.7)', borderRadius: 3, padding: '2px 8px',
            fontSize: 10, color: 'var(--text2)', letterSpacing: '0.05em',
          }}>
            {content.type === 'video' ? '▶' : '♪'} {content.duration}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '14px 16px 16px' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 5 }}>
            {content.categoryLabel}
          </div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 16, fontWeight: 400, lineHeight: 1.3, marginBottom: 5 }}>
            {content.title}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>
            {content.description}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: 'var(--text3)' }}>⭐ {content.rating} · {formatNumber(content.views)}</span>
            <span style={{ fontSize: 9, letterSpacing: '0.1em', padding: '3px 8px', borderRadius: 2, textTransform: 'uppercase', background: tc.bg, color: tc.color }}>
              {content.tier === 'free' ? 'Gratis' : content.tier === 'basic' ? 'Basic' : 'Premium'}
            </span>
          </div>

          {showProgress && userProgress != null && userProgress > 0 && (
            <div style={{ height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 1, marginTop: 10 }}>
              <div style={{ height: '100%', width: `${userProgress}%`, background: 'var(--gold)', borderRadius: 1 }} />
            </div>
          )}
        </div>
      </Link>

      {/* Save button */}
      {user && (
        <button
          onClick={e => { e.preventDefault(); toggleSaved(content.id) }}
          style={{
            position: 'absolute', top: 10, left: 10,
            background: 'rgba(8,8,8,0.6)', border: 'none', borderRadius: '50%',
            width: 28, height: 28, fontSize: 13, cursor: 'pointer',
            backdropFilter: 'blur(4px)',
          }}
        >
          {isSaved ? '💛' : '🤍'}
        </button>
      )}
    </div>
  )
}
