'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAppStore()
  const router = useRouter()

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) { setStep(2); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    login(form.email, form.password)
    router.push('/auth/onboarding')
  }

  const inputStyle = {
    width: '100%', background: 'var(--bg2)', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 6, padding: '12px 16px', color: 'var(--text)', fontSize: 14, outline: 'none',
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(201,169,110,0.05) 0%,transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 600, color: 'var(--gold)' }}>
            Jiwa<span style={{ color: 'var(--text2)', fontWeight: 300, fontStyle: 'italic' }}>Path</span>
          </Link>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, justifyContent: 'center' }}>
          {[1, 2].map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 500,
                background: step >= s ? 'var(--gold)' : 'var(--surface)',
                color: step >= s ? '#080808' : 'var(--muted)',
                border: step >= s ? 'none' : '1px solid rgba(255,255,255,0.1)',
              }}>{s}</div>
              {s === 1 && <div style={{ width: 40, height: 1, background: step > 1 ? 'var(--gold)' : 'rgba(255,255,255,0.1)' }} />}
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid rgba(201,169,110,0.12)', borderRadius: 14, padding: '40px 36px' }}>
          {step === 1 ? (
            <>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 400, marginBottom: 8 }}>Mulai perjalananmu</h1>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 32 }}>Gratis selamanya · Upgrade kapan saja</p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Nama</label>
                  <input style={inputStyle} type="text" placeholder="Nama kamu" value={form.name} onChange={e => update('name', e.target.value)} required
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Email</label>
                  <input style={inputStyle} type="email" placeholder="kamu@email.com" value={form.email} onChange={e => update('email', e.target.value)} required
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                </div>
                <button type="submit" style={{ width: '100%', background: 'var(--gold)', color: '#080808', padding: '13px', borderRadius: 4, fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', cursor: 'pointer', marginTop: 4 }}>
                  Lanjut →
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 400, marginBottom: 8 }}>Buat password</h1>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 32 }}>Hampir selesai, {form.name} 🌸</p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, letterSpacing: '0.1em', color: 'var(--text2)', textTransform: 'uppercase', marginBottom: 8 }}>Password</label>
                  <input style={inputStyle} type="password" placeholder="Min. 8 karakter" value={form.password} onChange={e => update('password', e.target.value)} required minLength={6}
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,169,110,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                </div>
                <div style={{ background: 'rgba(201,169,110,0.06)', border: '1px solid rgba(201,169,110,0.1)', borderRadius: 8, padding: '14px 16px', fontSize: 12, color: 'var(--text2)', lineHeight: 1.7 }}>
                  ✦ Akun gratis termasuk 50+ konten &amp; 1 meditasi/hari<br />
                  ✦ Upgrade kapan saja ke paket Premium
                </div>
                <button type="submit" disabled={loading} style={{ width: '100%', background: 'var(--gold)', color: '#080808', padding: '13px', borderRadius: 4, fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Membuat akun...' : 'Buat Akun Gratis'}
                </button>
              </form>
            </>
          )}

          <div style={{ textAlign: 'center', marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: 13, color: 'var(--text2)' }}>
            Sudah punya akun?{' '}
            <Link href="/auth/login" style={{ color: 'var(--gold)' }}>Masuk</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
