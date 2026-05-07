export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const h = Math.floor(m / 60)
  if (h > 0) return `${h}j ${m % 60}m`
  return `${m} menit`
}

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return n.toString()
}

export function formatRupiah(n: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function tierLabel(tier: string): string {
  if (tier === 'free') return 'Gratis'
  if (tier === 'basic') return 'Basic'
  return 'Premium'
}

export function tierColor(tier: string): string {
  if (tier === 'free') return 'badge-free'
  if (tier === 'basic') return 'badge-basic'
  return 'badge-premium'
}
