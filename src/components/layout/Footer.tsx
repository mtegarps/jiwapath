import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{
      padding: '48px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: 40,
      alignItems: 'end',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600, color: 'var(--gold)', marginBottom: 6 }}>JiwaPath</div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 12, color: 'var(--muted)', fontStyle: 'italic' }}>Perjalanan menuju jiwa yang utuh &amp; damai</div>
      </div>
      <div style={{ display: 'flex', gap: 24 }}>
        {['Tentang', 'Blog', 'Komunitas', 'Privasi', 'Kontak'].map((l) => (
          <Link key={l} href="#" style={{ fontSize: 12, color: 'var(--text2)', letterSpacing: '0.04em', transition: 'color 0.2s' }}>{l}</Link>
        ))}
      </div>
    </footer>
  )
}
