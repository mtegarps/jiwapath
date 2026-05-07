# JiwaPath 🌸

Platform konten self-development spiritual & emosional — dark luxury aesthetic, Netflix-style UX, GSAP animations.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Animations**: GSAP + ScrollTrigger
- **State**: Zustand (persisted)
- **Fonts**: Cormorant Garamond + DM Sans

---

## Cara Jalankan

```bash
# Install dependencies
npm install

# Dev server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

---

## Struktur Halaman

| Route | Halaman |
|-------|---------|
| `/` | Landing page utama |
| `/explore` | Browse semua konten + filter |
| `/courses` | Daftar semua kursus |
| `/courses/[id]` | Detail kursus + episode list |
| `/player/[id]` | Video/audio player |
| `/membership` | Halaman paket & harga |
| `/dashboard` | Dashboard member |
| `/auth/login` | Halaman login |
| `/auth/register` | Halaman register (2 step) |
| `/auth/onboarding` | Quiz personalisasi |

---

## Demo Login

Isi email & password apapun → langsung masuk sebagai dummy user.

---

## Struktur Folder

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── explore/
│   ├── courses/
│   ├── player/[id]/
│   ├── membership/
│   ├── dashboard/
│   └── auth/
│       ├── login/
│       ├── register/
│       └── onboarding/
├── components/
│   ├── layout/             # Navbar, Footer
│   └── content/            # ContentCard, CourseCard, ContentRow
├── data/
│   └── dummy.ts            # Semua dummy data
└── lib/
    ├── store.ts            # Zustand store
    └── utils.ts            # Helper functions
```

---

## Design System

```css
--bg: #080808          /* Background utama */
--gold: #c9a96e        /* Warna aksen gold */
--serif: Cormorant Garamond
--sans: DM Sans
```

---

## Menghubungkan ke Backend

1. Ganti data di `src/data/dummy.ts` dengan API calls
2. Update `src/lib/store.ts` untuk handle real auth (JWT/session)
3. Tambahkan API routes di `src/app/api/` atau gunakan external backend (Laravel/NestJS)

---

## Fitur yang Sudah Ada

- ✅ Landing page cinematic dengan GSAP entrance + ScrollTrigger
- ✅ Auth flow: Login → Register (2-step) → Onboarding quiz
- ✅ Netflix-style content rows dengan horizontal scroll
- ✅ Video/audio player dengan progress tracking
- ✅ Explore page dengan search + multi-filter
- ✅ Course detail dengan episode list + lock/unlock
- ✅ Membership page dengan comparison table + FAQ accordion
- ✅ Member dashboard: streak, stats, journal, weekly bar chart
- ✅ Save/bookmark konten
- ✅ Zustand persistent state

## Fitur Selanjutnya (Backend)

- [ ] Real authentication (JWT/session)
- [ ] Payment gateway (Xendit)
- [ ] CMS konten (upload video/audio)
- [ ] Admin dashboard
- [ ] Real-time streaming
- [ ] Push notifications
- [ ] Community forum
