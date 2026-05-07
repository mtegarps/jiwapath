'use client'
import { useState, useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContentCard from '@/components/content/ContentCard'
import { allContent, categories } from '@/data/dummy'
import type { Category } from '@/data/dummy'

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState('semua')
  const [activeType, setActiveType] = useState('semua')
  const [activeTier, setActiveTier] = useState('semua')
  const [search, setSearch] = useState('')

  const filtered = allContent.filter(c => {
    const matchCat = activeCategory === 'semua' || c.category === activeCategory
    const matchType = activeType === 'semua' || c.type === activeType
    const matchTier = activeTier === 'semua' || c.tier === activeTier
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchType && matchTier && matchSearch
  })

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      gsap.fromTo('.explore-hero-text', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' })
    }
    init()
  }, [])

  const filterBtnStyle = (active: boolean) => ({
    padding: '8px 18px', borderRadius: 30, fontSize: 12, cursor: 'pointer',
    border: active ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)',
    background: active ? 'rgba(201,169,110,0.12)' : 'transparent',
    color: active ? 'var(--gold)' : 'var(--text2)',
    transition: 'all 0.2s', letterSpacing: '0.04em',
  } as React.CSSProperties)

  return (
    <>
      <Navbar />
      <main style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 80 }}>

        {/* Hero */}
        <section style={{ padding: '60px 48px 40px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="explore-hero-text" style={{ opacity: 0, fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 12 }}>
            Perpustakaan konten
          </div>
          <h1 className="explore-hero-text" style={{ opacity: 0, fontFamily: 'var(--serif)', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 300, lineHeight: 1.15, marginBottom: 16 }}>
            Jelajahi <em style={{ fontStyle: 'italic' }}>2.400+</em> konten<br />healing & self-development
          </h1>

          {/* Search */}
          <div className="explore-hero-text" style={{ opacity: 0, position: 'relative', maxWidth: 480, marginTop: 28 }}>
            <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 16 }}>🔍</span>
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Cari meditasi, topik, instruktur..."
              style={{
                width: '100%', background: 'var(--surface)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, padding: '12px 16px 12px 44px', color: 'var(--text)', fontSize: 14, outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.3)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
          </div>
        </section>

        {/* Filters */}
        <section style={{ padding: '24px 48px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Categories */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={filterBtnStyle(activeCategory === cat.id)}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Type & Tier */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', marginRight: 4 }}>Format:</span>
            {[['semua', 'Semua'], ['video', '▶ Video'], ['audio', '♪ Audio']].map(([v, l]) => (
              <button key={v} onClick={() => setActiveType(v)} style={filterBtnStyle(activeType === v)}>{l}</button>
            ))}
            <span style={{ width: 1, height: 16, background: 'rgba(255,255,255,0.1)', display: 'inline-block', margin: '0 8px' }} />
            <span style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', marginRight: 4 }}>Akses:</span>
            {[['semua', 'Semua'], ['free', 'Gratis'], ['basic', 'Basic'], ['premium', 'Premium']].map(([v, l]) => (
              <button key={v} onClick={() => setActiveTier(v)} style={filterBtnStyle(activeTier === v)}>{l}</button>
            ))}
          </div>
        </section>

        {/* Results */}
        <section style={{ padding: '32px 48px' }}>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 28 }}>
            Menampilkan <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> konten
          </div>
          {filtered.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 20 }}>
              {filtered.map(c => <ContentCard key={c.id} content={c} showProgress />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text2)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginBottom: 8 }}>Tidak ditemukan</div>
              <div style={{ fontSize: 13 }}>Coba kata kunci atau filter yang berbeda</div>
            </div>
          )}
        </section>

        <Footer />
      </main>
    </>
  )
}
