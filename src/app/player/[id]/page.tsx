'use client'
import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { allContent } from '@/data/dummy'
import { useAppStore } from '@/lib/store'
import { formatNumber } from '@/lib/utils'

export default function PlayerPage() {
  const { id } = useParams()
  const content = allContent.find(c => c.id === id)
  const { user, toggleSaved, markComplete, updateProgress } = useAppStore()
  const router = useRouter()

  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(80)
  const [muted, setMuted] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState('')
  const [completed, setCompleted] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const userProgress = user?.inProgress.find(p => p.contentId === id as string)?.progress ?? 0
  const isSaved = user?.savedContent.includes(id as string)
  const isCompleted = user?.completedContent.includes(id as string)

  useEffect(() => { setProgress(userProgress) }, [userProgress])

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          const next = Math.min(p + 0.3, 100)
          updateProgress(id as string, next)
          if (next >= 100 && !completed) {
            setCompleted(true)
            markComplete(id as string)
            setPlaying(false)
          }
          return next
        })
      }, 300)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [playing, id, completed])

  if (!content) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
        <p style={{ color: 'var(--text2)' }}>Konten tidak ditemukan</p>
        <Link href="/explore" style={{ color: 'var(--gold)', marginTop: 12, display: 'inline-block' }}>← Kembali ke Eksplorasi</Link>
      </div>
    </div>
  )

  const isLocked = content.tier === 'premium' && user?.plan === 'free'

  const formatTime = (pct: number) => {
    const elapsed = Math.floor((pct / 100) * content.durationSec)
    const m = Math.floor(elapsed / 60).toString().padStart(2, '0')
    const s = (elapsed % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }
  const totalTime = () => {
    const m = Math.floor(content.durationSec / 60).toString().padStart(2, '0')
    const s = (content.durationSec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const related = allContent.filter(c => c.category === content.category && c.id !== content.id).slice(0, 4)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{ padding: '16px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button onClick={() => router.back()} style={{ color: 'var(--text2)', fontSize: 20, lineHeight: 1 }}>←</button>
          <Link href="/" style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 600, color: 'var(--gold)' }}>JiwaPath</Link>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setShowNotes(n => !n)} style={{ padding: '7px 16px', borderRadius: 4, border: '1px solid rgba(255,255,255,0.12)', color: 'var(--text2)', fontSize: 12, background: showNotes ? 'rgba(255,255,255,0.08)' : 'transparent' }}>
            📝 Catatan
          </button>
          {user && (
            <button onClick={() => toggleSaved(content.id)} style={{ padding: '7px 16px', borderRadius: 4, border: '1px solid rgba(255,255,255,0.12)', color: isSaved ? 'var(--gold)' : 'var(--text2)', fontSize: 12, background: isSaved ? 'rgba(201,169,110,0.1)' : 'transparent' }}>
              {isSaved ? '💛 Tersimpan' : '🤍 Simpan'}
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', flex: 1 }}>
        {/* Main player area */}
        <div style={{ padding: '40px 48px' }}>
          {/* Video/Audio display */}
          <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', background: 'linear-gradient(135deg,#1a1408,#0a0a0a)', aspectRatio: content.type === 'video' ? '16/9' : '16/6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, border: '1px solid rgba(201,169,110,0.1)' }}>
            {isLocked ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>🔒</div>
                <p style={{ fontFamily: 'var(--serif)', fontSize: 20, marginBottom: 8 }}>Konten Premium</p>
                <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 24 }}>Upgrade untuk mengakses konten ini</p>
                <Link href="/membership" style={{ background: 'var(--gold)', color: '#080808', padding: '12px 28px', borderRadius: 4, fontSize: 13, fontWeight: 500 }}>
                  Upgrade Sekarang
                </Link>
              </div>
            ) : (
              <>
                <span style={{ fontSize: content.type === 'video' ? 120 : 80, opacity: 0.12 }}>{content.emoji}</span>
                {/* Play overlay */}
                {!playing && (
                  <button
                    onClick={() => setPlaying(true)}
                    style={{ position: 'absolute', width: 72, height: 72, borderRadius: '50%', background: 'rgba(201,169,110,0.25)', border: '2px solid rgba(201,169,110,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,169,110,0.4)'; (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.08)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,169,110,0.25)'; (e.currentTarget as HTMLButtonElement).style.transform = 'none' }}
                  >
                    <div style={{ width: 0, height: 0, borderTop: '14px solid transparent', borderBottom: '14px solid transparent', borderLeft: '24px solid var(--gold)', marginLeft: 5 }} />
                  </button>
                )}
                {playing && (
                  <button
                    onClick={() => setPlaying(false)}
                    style={{ position: 'absolute', width: 72, height: 72, borderRadius: '50%', background: 'rgba(201,169,110,0.25)', border: '2px solid rgba(201,169,110,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', cursor: 'pointer', gap: 5 }}
                  >
                    <div style={{ width: 4, height: 22, background: 'var(--gold)', borderRadius: 2 }} />
                    <div style={{ width: 4, height: 22, background: 'var(--gold)', borderRadius: 2 }} />
                  </button>
                )}
                {completed && (
                  <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(76,175,125,0.9)', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                    ✓ Selesai
                  </div>
                )}
              </>
            )}
          </div>

          {/* Controls */}
          {!isLocked && (
            <div style={{ background: 'var(--surface)', borderRadius: 10, padding: '20px 24px', marginBottom: 28, border: '1px solid rgba(255,255,255,0.06)' }}>
              {/* Progress bar */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text2)', marginBottom: 8 }}>
                  <span>{formatTime(progress)}</span>
                  <span>{totalTime()}</span>
                </div>
                <div
                  style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, cursor: 'pointer', position: 'relative' }}
                  onClick={e => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const pct = ((e.clientX - rect.left) / rect.width) * 100
                    setProgress(pct)
                    updateProgress(content.id, pct)
                  }}
                >
                  <div style={{ height: '100%', width: `${progress}%`, background: 'var(--gold)', borderRadius: 2, transition: 'width 0.1s' }} />
                  <div style={{ position: 'absolute', top: '50%', left: `${progress}%`, transform: 'translate(-50%,-50%)', width: 14, height: 14, borderRadius: '50%', background: 'var(--gold)', boxShadow: '0 2px 8px rgba(201,169,110,0.4)' }} />
                </div>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <button onClick={() => setProgress(p => Math.max(0, p - 5))} style={{ fontSize: 20, color: 'var(--text2)', background: 'none', border: 'none', cursor: 'pointer' }}>⏮</button>
                  <button
                    onClick={() => setPlaying(p => !p)}
                    style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--gold)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    {playing
                      ? <span style={{ display: 'flex', gap: 4 }}><div style={{ width: 3, height: 16, background: '#080808', borderRadius: 1 }} /><div style={{ width: 3, height: 16, background: '#080808', borderRadius: 1 }} /></span>
                      : <div style={{ width: 0, height: 0, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', borderLeft: '16px solid #080808', marginLeft: 3 }} />}
                  </button>
                  <button onClick={() => setProgress(p => Math.min(100, p + 5))} style={{ fontSize: 20, color: 'var(--text2)', background: 'none', border: 'none', cursor: 'pointer' }}>⏭</button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button onClick={() => setMuted(m => !m)} style={{ fontSize: 16, color: 'var(--text2)', background: 'none', border: 'none', cursor: 'pointer' }}>
                    {muted ? '🔇' : '🔊'}
                  </button>
                  <input type="range" min={0} max={100} value={muted ? 0 : volume} onChange={e => setVolume(Number(e.target.value))}
                    style={{ width: 80, accentColor: 'var(--gold)' }} />
                </div>
              </div>
            </div>
          )}

          {/* Info */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 10, letterSpacing: '0.12em', padding: '4px 10px', borderRadius: 3, background: 'rgba(201,169,110,0.12)', color: 'var(--gold)', textTransform: 'uppercase' }}>{content.categoryLabel}</span>
              <span style={{ fontSize: 10, letterSpacing: '0.1em', padding: '4px 10px', borderRadius: 3, background: 'rgba(255,255,255,0.08)', color: 'var(--text2)', textTransform: 'uppercase' }}>{content.type}</span>
              <span style={{ fontSize: 10, letterSpacing: '0.1em', padding: '4px 10px', borderRadius: 3, background: 'rgba(255,255,255,0.06)', color: 'var(--text2)' }}>{content.duration}</span>
            </div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 400, lineHeight: 1.2, marginBottom: 12 }}>{content.title}</h1>
            <p style={{ fontSize: 14, lineHeight: 1.85, color: 'var(--text2)', marginBottom: 20 }}>{content.longDescription}</p>

            <div style={{ display: 'flex', gap: 24, fontSize: 12, color: 'var(--text2)' }}>
              <span>⭐ {content.rating} ({formatNumber(content.totalRatings)} ulasan)</span>
              <span>👁 {formatNumber(content.views)} ditonton</span>
            </div>
          </div>

          {/* Instructor */}
          <div style={{ padding: '20px', background: 'var(--surface)', borderRadius: 10, border: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 16, alignItems: 'center' }}>
            <span style={{ fontSize: 40 }}>{content.instructorAvatar}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{content.instructor}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{content.instructorTitle}</div>
            </div>
          </div>

          {/* Notes panel */}
          {showNotes && (
            <div style={{ marginTop: 24, background: 'var(--surface)', borderRadius: 10, padding: 24, border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 18, marginBottom: 16 }}>Catatan Sesi</div>
              <textarea
                value={notes} onChange={e => setNotes(e.target.value)}
                placeholder="Tuliskan refleksimu, insight yang muncul, atau hal yang ingin kamu ingat..."
                style={{ width: '100%', minHeight: 140, background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '14px', color: 'var(--text)', fontSize: 14, lineHeight: 1.7, outline: 'none', resize: 'vertical' }}
              />
              <div style={{ textAlign: 'right', marginTop: 10 }}>
                <button style={{ background: 'var(--gold)', color: '#080808', padding: '8px 20px', borderRadius: 4, fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>Simpan Catatan</button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Related */}
        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.06)', padding: '40px 24px', overflowY: 'auto' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 20 }}>Konten Terkait</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {related.map(r => (
              <Link key={r.id} href={`/player/${r.id}`} style={{ display: 'flex', gap: 12, padding: '12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)', background: 'var(--surface)', cursor: 'pointer', transition: 'all 0.2s', textDecoration: 'none' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(201,169,110,0.2)'; (e.currentTarget as HTMLAnchorElement).style.background = 'var(--surface2)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLAnchorElement).style.background = 'var(--surface)' }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 6, background: 'linear-gradient(135deg,#1a1408,#0a0a0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>{r.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)' }}>{r.duration} · {r.type}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
