'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'

const questions = [
  {
    id: 'q1', question: 'Apa yang paling kamu rasakan saat ini?',
    options: [
      { id: 'a', emoji: '😟', label: 'Cemas & gelisah' },
      { id: 'b', emoji: '😔', label: 'Sedih & kehilangan arah' },
      { id: 'c', emoji: '😤', label: 'Marah & frustrasi' },
      { id: 'd', emoji: '😶', label: 'Mati rasa & hampa' },
    ],
  },
  {
    id: 'q2', question: 'Apa tujuan utamamu bergabung?',
    options: [
      { id: 'a', emoji: '🌱', label: 'Mengenal diri lebih dalam' },
      { id: 'b', emoji: '💙', label: 'Menyembuhkan luka batin' },
      { id: 'c', emoji: '🧘', label: 'Belajar meditasi & mindfulness' },
      { id: 'd', emoji: '💫', label: 'Transformasi hidup menyeluruh' },
    ],
  },
  {
    id: 'q3', question: 'Berapa waktu yang bisa kamu luangkan per hari?',
    options: [
      { id: 'a', emoji: '⚡', label: '10–15 menit' },
      { id: 'b', emoji: '🌿', label: '20–30 menit' },
      { id: 'c', emoji: '🌊', label: '30–60 menit' },
      { id: 'd', emoji: '🔥', label: 'Lebih dari 60 menit' },
    ],
  },
  {
    id: 'q4', question: 'Pengalamanmu dengan meditasi / self-development?',
    options: [
      { id: 'a', emoji: '🌱', label: 'Baru pertama kali' },
      { id: 'b', emoji: '🌿', label: 'Pernah mencoba beberapa kali' },
      { id: 'c', emoji: '🌳', label: 'Sudah rutin 6+ bulan' },
      { id: 'd', emoji: '🏔️', label: 'Praktisi berpengalaman' },
    ],
  },
]

export default function OnboardingPage() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const { completeOnboarding } = useAppStore()
  const router = useRouter()

  const q = questions[current]
  const progress = ((current) / questions.length) * 100

  const handleAnswer = (optionId: string) => {
    const newAnswers = { ...answers, [q.id]: optionId }
    setAnswers(newAnswers)
    if (current < questions.length - 1) {
      setTimeout(() => setCurrent(c => c + 1), 300)
    } else {
      setDone(true)
    }
  }

  const handleFinish = () => {
    completeOnboarding()
    router.push('/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 40%,rgba(201,169,110,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 560, position: 'relative' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 600, color: 'var(--gold)', marginBottom: 8 }}>JiwaPath</div>
          {!done && (
            <p style={{ fontSize: 12, color: 'var(--text2)', letterSpacing: '0.05em' }}>
              Langkah {current + 1} dari {questions.length}
            </p>
          )}
        </div>

        {/* Progress bar */}
        {!done && (
          <div style={{ height: 2, background: 'var(--surface2)', borderRadius: 1, marginBottom: 48, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: 'var(--gold)', borderRadius: 1, transition: 'width 0.4s ease' }} />
          </div>
        )}

        {!done ? (
          <div style={{ animation: 'fadeUp 0.4s ease' }}>
            <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:none } }`}</style>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 400, textAlign: 'center', lineHeight: 1.3, marginBottom: 40 }}>
              {q.question}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {q.options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleAnswer(opt.id)}
                  style={{
                    background: answers[q.id] === opt.id ? 'rgba(201,169,110,0.15)' : 'var(--surface)',
                    border: answers[q.id] === opt.id ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12, padding: '24px 20px',
                    cursor: 'pointer', textAlign: 'center',
                    transition: 'all 0.2s ease',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                  }}
                  onMouseEnter={e => { if (answers[q.id] !== opt.id) { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,169,110,0.3)'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,169,110,0.06)' } }}
                  onMouseLeave={e => { if (answers[q.id] !== opt.id) { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)' } }}
                >
                  <span style={{ fontSize: 36 }}>{opt.emoji}</span>
                  <span style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.4 }}>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', animation: 'fadeUp 0.5s ease' }}>
            <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:none } }`}</style>
            <div style={{ fontSize: 72, marginBottom: 24 }}>🌸</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 400, lineHeight: 1.2, marginBottom: 16 }}>
              Perjalananmu<br />sudah dimulai
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.9, marginBottom: 12, maxWidth: 400, margin: '0 auto 12px' }}>
              Berdasarkan jawabanmu, kami sudah menyiapkan konten yang paling relevan untuk perjalananmu.
            </p>
            <p style={{ fontSize: 13, color: 'var(--gold)', marginBottom: 40, fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
              Ingat: setiap langkah kecil adalah kemajuan 🌱
            </p>
            <button onClick={handleFinish} style={{ background: 'var(--gold)', color: '#080808', padding: '15px 40px', borderRadius: 4, fontSize: 14, fontWeight: 500, letterSpacing: '0.08em', cursor: 'pointer' }}>
              Mulai Eksplorasi →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
