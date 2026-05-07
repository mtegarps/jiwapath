'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, isLoggedIn } = useAppStore()
  const router = useRouter()

  useEffect(() => { if (isLoggedIn) router.push('/dashboard') }, [isLoggedIn, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    login(email, password)
    router.push('/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      {/* Background glow */}
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,169,110,0.05) 0%,transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link href="/" style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 600, color: 'var(--gold)' }}>
            Jiwa<span style={{ color: 'var(--text2)', fontWeight: 300, fontStyle: 'italic' }}>Path</span>
          </Link>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 8, fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
            Selamat datang kembali
          </p>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.12)', borderRadius: 14, padding: '40px 36px' }}>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 400, marginBottom: 8 }}>Masuk</h1>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 32 }}>Lanjutkan perjalananmu</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="kamu@email.com" required
                style={{ width: '100%', background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '12px 16px', color: 'var(--text)', fontSize: 14, outline: 'none', transition: 'border-color 0.2s' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.4)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" required
                style={{ width: '100%', background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: '12px 16px', color: 'var(--text)', fontSize: 14, outline: 'none', transition: 'border-color 0.2s' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.4)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
              <div style={{ textAlign: 'right', marginTop: 8 }}>
                <Link href="#" style={{ fontSize: 12, color: 'var(--gold)' }}>Lupa password?</Link>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', background: 'var(--gold)', color: '#080808',
              padding: '13px', borderRadius: 4, fontSize: 13, fontWeight: 500, letterSpacing: '0.08em',
              cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
              marginTop: 4, transition: 'all 0.25s',
            }}>
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 13, color: 'var(--text2)' }}>
            Belum punya akun?{' '}
            <Link href="/auth/register" style={{ color: 'var(--gold)' }}>Daftar gratis</Link>
          </div>
        </div>

        {/* Demo hint */}
        <div style={{ marginTop: 20, padding: '12px 16px', background: 'rgba(201,169,110,0.06)', border: '1px solid rgba(201,169,110,0.12)', borderRadius: 8, fontSize: 12, color: 'var(--text2)', textAlign: 'center' }}>
          💡 Isi email &amp; password apa saja untuk demo login
        </div>
      </div>
    </div>
  )
}
