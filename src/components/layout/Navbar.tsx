'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isLoggedIn, user, logout } = useAppStore()
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '18px 48px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled || !isHome ? 'rgba(8,8,8,0.97)' : 'linear-gradient(to bottom,rgba(8,8,8,.92) 0%,transparent 100%)',
      borderBottom: scrolled ? '1px solid rgba(201,169,110,0.1)' : 'none',
      transition: 'all 0.3s ease',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
    }}>
      <Link href="/" style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--gold)' }}>
        Jiwa<span style={{ color: 'var(--text2)', fontWeight: 300, fontStyle: 'italic' }}>Path</span>
      </Link>

      <ul style={{ display: 'flex', gap: 32, listStyle: 'none', alignItems: 'center' }}>
        {[['Eksplorasi', '/explore'], ['Kursus', '/courses'], ['Membership', '/membership']].map(([label, href]) => (
          <li key={href}>
            <Link href={href} style={{ color: pathname === href ? 'var(--gold)' : 'var(--text2)', fontSize: 13, letterSpacing: '0.04em', transition: 'color 0.2s' }}>
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {isLoggedIn ? (
          <>
            <Link href="/dashboard" style={{
              background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.2)',
              color: 'var(--text)', padding: '8px 16px', borderRadius: 4, fontSize: 13,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span>{user?.avatar}</span> {user?.name}
            </Link>
            <button onClick={logout} style={{ color: 'var(--text2)', fontSize: 13, padding: '8px 14px' }}>Keluar</button>
          </>
        ) : (
          <>
            <Link href="/auth/login" style={{
              background: 'transparent', border: '1px solid rgba(201,169,110,0.3)',
              color: 'var(--gold)', padding: '8px 20px', borderRadius: 3, fontSize: 12, letterSpacing: '0.08em',
            }}>Masuk</Link>
            <Link href="/auth/register" style={{
              background: 'var(--gold)', color: '#080808',
              padding: '9px 22px', borderRadius: 3, fontSize: 12, fontWeight: 500, letterSpacing: '0.08em',
            }}>Mulai Gratis</Link>
          </>
        )}
      </div>
    </nav>
  )
}
