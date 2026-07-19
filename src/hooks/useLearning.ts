import { useState, useEffect, useCallback } from 'react'
import type { LearningProgress } from '../types'

const LEARNING_KEY = 'anor_learning'

const DEFAULT_PROGRESS: LearningProgress = {
  seeds: 0,
  streak: 0,
  lastActivityDate: '',
  completedLessons: [],
  earnedBadges: [],
  lessonsCompletedToday: 0,
  lastLessonDate: '',
  isPremium: false,
}

// Thresholds: seeds needed to reach each level
const LEVEL_THRESHOLDS = [0, 50, 120, 210, 320, 450, 600, 770, 960, 1170, 1400]

export function getLevel(seeds: number): number {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (seeds >= LEVEL_THRESHOLDS[i]) level = i + 1
    else break
  }
  return Math.min(level, LEVEL_THRESHOLDS.length)
}

export function seedsToNextLevel(seeds: number): { current: number; needed: number; level: number } {
  const level = getLevel(seeds)
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  const currThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0
  return {
    current: seeds - currThreshold,
    needed: nextThreshold - currThreshold,
    level,
  }
}

export const FREE_DAILY_LIMIT = 3

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function yesterdayISO() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

export function useLearning() {
  const [progress, setProgress] = useState<LearningProgress>(() => {
    try {
      const stored = localStorage.getItem(LEARNING_KEY)
      return stored ? { ...DEFAULT_PROGRESS, ...JSON.parse(stored) } : DEFAULT_PROGRESS
    } catch {
      return DEFAULT_PROGRESS
    }
  })

  useEffect(() => {
    localStorage.setItem(LEARNING_KEY, JSON.stringify(progress))
  }, [progress])

  const today = todayISO()

  // How many lessons the user has completed today (resets at midnight)
  const lessonsCompletedToday =
    progress.lastLessonDate === today ? progress.lessonsCompletedToday : 0

  const canDoLesson = progress.isPremium || lessonsCompletedToday < FREE_DAILY_LIMIT

  /**
   * Mark a lesson or unit review as complete, award seeds, update streak.
   * Returns `false` if the daily limit has been reached (shouldn't be called
   * in that case, but guard anyway).
   */
  const completeLesson = useCallback(
    (lessonId: string, seedsReward: number): boolean => {
      let success = false
      setProgress(prev => {
        if (prev.completedLessons.includes(lessonId)) return prev

        const todayLocal = todayISO()
        const todayCount =
          prev.lastLessonDate === todayLocal ? prev.lessonsCompletedToday : 0

        if (!prev.isPremium && todayCount >= FREE_DAILY_LIMIT) return prev

        // ── Streak logic ──────────────────────────────────────────
        let newStreak = prev.streak
        if (prev.lastActivityDate !== todayLocal) {
          if (prev.lastActivityDate === yesterdayISO()) {
            newStreak = (prev.streak || 0) + 1
          } else {
            newStreak = 1 // missed a day → reset
          }
        }

        success = true
        return {
          ...prev,
          seeds: prev.seeds + seedsReward,
          streak: newStreak,
          lastActivityDate: todayLocal,
          completedLessons: [...prev.completedLessons, lessonId],
          lessonsCompletedToday: todayCount + 1,
          lastLessonDate: todayLocal,
        }
      })
      return success
    },
    [],
  )

  /** Award a badge (idempotent). */
  const earnBadge = useCallback((badgeId: string) => {
    setProgress(prev => {
      if (prev.earnedBadges.includes(badgeId)) return prev
      return { ...prev, earnedBadges: [...prev.earnedBadges, badgeId] }
    })
  }, [])

  const isLessonComplete = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons],
  )

  /** Stub: wire this to a real paywall later. */
  const setPremium = useCallback((value: boolean) => {
    setProgress(prev => ({ ...prev, isPremium: value }))
  }, [])

  return {
    progress,
    level: getLevel(progress.seeds),
    lessonsCompletedToday,
    canDoLesson,
    completeLesson,
    earnBadge,
    isLessonComplete,
    setPremium,
  }
}
