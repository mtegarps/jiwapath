'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { dummyUser } from '@/data/dummy'

interface User {
  id: string
  name: string
  email: string
  avatar: string
  plan: string
  streak: number
  totalMinutes: number
  completedContent: string[]
  inProgress: { contentId: string; progress: number }[]
  savedContent: string[]
  enrolledCourses: string[]
}

interface AppStore {
  user: User | null
  isLoggedIn: boolean
  onboardingDone: boolean
  login: (email: string, _password: string) => void
  logout: () => void
  completeOnboarding: () => void
  toggleSaved: (contentId: string) => void
  markComplete: (contentId: string) => void
  updateProgress: (contentId: string, progress: number) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      onboardingDone: false,

      login: (_email: string, _password: string) => {
        set({ user: dummyUser, isLoggedIn: true })
      },

      logout: () => {
        set({ user: null, isLoggedIn: false, onboardingDone: false })
      },

      completeOnboarding: () => {
        set({ onboardingDone: true })
      },

      toggleSaved: (contentId: string) => {
        const { user } = get()
        if (!user) return
        const saved = user.savedContent.includes(contentId)
          ? user.savedContent.filter((id) => id !== contentId)
          : [...user.savedContent, contentId]
        set({ user: { ...user, savedContent: saved } })
      },

      markComplete: (contentId: string) => {
        const { user } = get()
        if (!user) return
        if (user.completedContent.includes(contentId)) return
        set({
          user: {
            ...user,
            completedContent: [...user.completedContent, contentId],
            totalMinutes: user.totalMinutes + 30,
          },
        })
      },

      updateProgress: (contentId: string, progress: number) => {
        const { user } = get()
        if (!user) return
        const inProgress = user.inProgress.map((p) =>
          p.contentId === contentId ? { ...p, progress } : p
        )
        if (!user.inProgress.find((p) => p.contentId === contentId)) {
          inProgress.push({ contentId, progress })
        }
        set({ user: { ...user, inProgress } })
      },
    }),
    { name: 'jiwapath-store' }
  )
)
