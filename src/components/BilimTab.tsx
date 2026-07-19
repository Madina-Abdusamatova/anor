import { useState } from 'react'
import type { LearningLesson, UnitReview } from '../types'
import { LEARNING_UNITS } from '../data/learningUnits'
import { LEARNING_ARTICLES } from '../data/learningArticles'
import { ARTICLES } from '../data/content'
import { useLearning, FREE_DAILY_LIMIT } from '../hooks/useLearning'
import { IkatBorder, PomegranateSeeds, GoldDivider, SuzaniCorner } from './UzbekPattern'
import { DarslarScreen } from './DarslarScreen'
import { LessonScreen } from './LessonScreen'
import { MaqolalarLearningScreen } from './MaqolalarLearningScreen'

// ─── Screen union ─────────────────────────────────────────────────────────────
type Screen =
  | { type: 'hub' }
  | { type: 'darslar' }
  | { type: 'lesson'; lesson: LearningLesson | UnitReview; unitId: string; isReview: boolean }
  | { type: 'maqolalar' }

// ─── Hub ──────────────────────────────────────────────────────────────────────

export function BilimTab() {
  const [screen, setScreen] = useState<Screen>({ type: 'hub' })

  const {
    progress,
    level,
    lessonsCompletedToday,
    canDoLesson,
    completeLesson,
    earnBadge,
    isLessonComplete,
  } = useLearning()

  // ── Navigate into a lesson ────────────────────────────────────────────────
  const handleStartLesson = (
    lesson: LearningLesson | UnitReview,
    unitId: string,
    isReview: boolean,
  ) => {
    setScreen({ type: 'lesson', lesson, unitId, isReview })
  }

  // ── Called by LessonScreen on quiz completion ─────────────────────────────
  const handleLessonComplete = (seedsReward: number) => {
    const activeLesson = screen.type === 'lesson' ? screen.lesson : null
    if (!activeLesson) return

    completeLesson(activeLesson.lesson_id, seedsReward)

    // Check badge: if this was the unit review, award badge
    if (screen.type === 'lesson' && screen.isReview) {
      const unit = LEARNING_UNITS.find(u => u.unit_id === screen.unitId)
      if (unit) earnBadge(unit.badge_id)
    }
  }

  // ── Sub-screen routing ────────────────────────────────────────────────────
  if (screen.type === 'darslar') {
    return (
      <DarslarScreen
        completedLessons={progress.completedLessons}
        earnedBadges={progress.earnedBadges}
        canDoLesson={canDoLesson}
        lessonsCompletedToday={lessonsCompletedToday}
        isPremium={progress.isPremium}
        onStartLesson={handleStartLesson}
        onBack={() => setScreen({ type: 'hub' })}
      />
    )
  }

  if (screen.type === 'lesson') {
    return (
      <LessonScreen
        lesson={screen.lesson}
        isReview={screen.isReview}
        onComplete={handleLessonComplete}
        onBack={() => setScreen({ type: 'darslar' })}
      />
    )
  }

  if (screen.type === 'maqolalar') {
    return (
      <MaqolalarLearningScreen onBack={() => setScreen({ type: 'hub' })} />
    )
  }

  // ── Hub screen ────────────────────────────────────────────────────────────
  return <HubScreen
    screen={screen}
    progress={progress}
    level={level}
    lessonsCompletedToday={lessonsCompletedToday}
    canDoLesson={canDoLesson}
    isLessonComplete={isLessonComplete}
    onGoMaqolalar={() => setScreen({ type: 'maqolalar' })}
    onGoDarslar={() => setScreen({ type: 'darslar' })}
  />
}

// ─── Hub screen component (extracted for clarity) ────────────────────────────

function HubScreen({
  progress,
  level,
  lessonsCompletedToday,
  canDoLesson,
  isLessonComplete,
  onGoMaqolalar,
  onGoDarslar,
}: {
  screen: Screen
  progress: ReturnType<typeof useLearning>['progress']
  level: number
  lessonsCompletedToday: number
  canDoLesson: boolean
  isLessonComplete: (id: string) => boolean
  onGoMaqolalar: () => void
  onGoDarslar: () => void
}) {
  // Derive a "current progress" label for the Darslar card
  const currentUnitLabel = (() => {
    for (const unit of LEARNING_UNITS) {
      const doneLessons = unit.lessons.filter(l =>
        isLessonComplete(l.lesson_id),
      ).length
      const totalLessons = unit.lessons.length
      if (doneLessons < totalLessons) {
        return `${unit.unit_title}, ${doneLessons}/${totalLessons} dars`
      }
    }
    return `${LEARNING_UNITS.length} birlik yakunlandi 🎉`
  })()

  const totalArticles = LEARNING_ARTICLES.length + ARTICLES.length

  // Level progress bar
  const seedsForThisLevel = progress.seeds - [0, 50, 120, 210, 320, 450, 600, 770, 960, 1170, 1400][level - 1]
  const seedsNeeded = ([0, 50, 120, 210, 320, 450, 600, 770, 960, 1170, 1400][level] ?? 1400) -
    ([0, 50, 120, 210, 320, 450, 600, 770, 960, 1170, 1400][level - 1] ?? 0)
  const levelPct = Math.min(100, Math.round((seedsForThisLevel / Math.max(1, seedsNeeded)) * 100))

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
        <IkatBorder />

        {/* Header */}
        <div className="px-4 pt-4 flex items-center justify-between mb-2">
          <div>
            <h1 className="text-xl font-bold text-pomegranate-700">Bilim</h1>
            <p className="text-xs text-gray-400">O'rganish — bu kuch</p>
          </div>
          <SuzaniCorner size={36} />
        </div>

        <GoldDivider />

        {/* Daily limit banner */}
        {!canDoLesson && !progress.isPremium && (
          <div className="mx-4 mt-3 bg-gold-500/10 border border-gold-500/30 rounded-2xl px-4 py-3">
            <p className="text-xs text-gold-700 font-semibold">
              🌟 Bugunlik darslar tugadi ({lessonsCompletedToday}/{FREE_DAILY_LIMIT})
            </p>
            <p className="text-xs text-gold-600 mt-0.5">
              Ertaga yangi darslar ochilib turadi. Maqolalar esa hech qachon cheklanmaydi!
            </p>
          </div>
        )}

        {/* ── Two big cards ─────────────────────────────────────────────── */}
        <div className="px-4 mt-4 space-y-3">

          {/* Maqolalar card */}
          <button
            onClick={onGoMaqolalar}
            className="w-full bg-white rounded-2xl p-5 shadow-sm border border-blush-100 text-left transition-all active:scale-95 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full"
              style={{ background: 'radial-gradient(circle at top right, #FFF0F2 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">📖</span>
                <div>
                  <p className="font-bold text-pomegranate-700 text-base">Maqolalar</p>
                  <p className="text-xs text-gray-400">{totalArticles} ta maqola</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Gormonlar, ovqatlanish va shifokorga murojaat haqida batafsil maqolalar.
                Barchasi bepul.
              </p>
              <div className="mt-3 flex items-center gap-1 text-pomegranate-500">
                <span className="text-xs font-semibold">O'qish →</span>
              </div>
            </div>
          </button>

          {/* Darslar card */}
          <button
            onClick={onGoDarslar}
            className="w-full rounded-2xl p-5 shadow-sm text-left transition-all active:scale-95 overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #C41E3A 0%, #9B1B2E 100%)' }}
          >
            <div className="absolute top-0 right-0 w-28 h-28 rounded-full"
              style={{ background: 'rgba(255,255,255,0.08)' }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🎓</span>
                <div>
                  <p className="font-bold text-white text-base">Darslar</p>
                  <p className="text-xs text-white/70">{LEARNING_UNITS.length} ta birlik</p>
                </div>
              </div>
              <p className="text-xs text-white/80 leading-relaxed mb-3">
                {currentUnitLabel}
              </p>
              {/* Overall progress bar */}
              <OverallProgressBar isLessonComplete={isLessonComplete} />
              <div className="mt-3 flex items-center gap-1 text-white">
                <span className="text-xs font-semibold">Davom etish →</span>
              </div>
            </div>
          </button>
        </div>

        {/* ── Stats row ─────────────────────────────────────────────────── */}
        <div className="px-4 mt-5">
          <div className="bg-white rounded-2xl shadow-sm border border-blush-100 p-4">
            <div className="grid grid-cols-3 divide-x divide-blush-100">
              <StatItem
                icon="🔥"
                value={String(progress.streak)}
                label="kun ketma-ket"
              />
              <StatItem
                icon="🏅"
                value={String(progress.earnedBadges.length)}
                label="nishon"
              />
              <StatItem
                icon="⭐"
                value={`${level}-daraja`}
                label={`${progress.seeds} 🌱`}
              />
            </div>

            {/* Level progress bar */}
            <div className="mt-3 pt-3 border-t border-blush-50">
              <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                <span>{level}-daraja</span>
                <span>{progress.seeds} urug'</span>
              </div>
              <div className="h-1.5 bg-blush-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-pomegranate-400 rounded-full transition-all"
                  style={{ width: `${levelPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Badges shelf ──────────────────────────────────────────────── */}
        {progress.earnedBadges.length > 0 && (
          <div className="px-4 mt-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Mening nishonlarim</p>
            <div className="flex gap-2 flex-wrap">
              {progress.earnedBadges.map(badgeId => {
                const unit = LEARNING_UNITS.find(u => u.badge_id === badgeId)
                return unit ? (
                  <div
                    key={badgeId}
                    className="bg-gold-500/10 border border-gold-500/20 rounded-xl px-3 py-2 flex items-center gap-1.5"
                  >
                    <span className="text-base">🏅</span>
                    <span className="text-xs font-semibold text-gold-700">{unit.badge_title}</span>
                  </div>
                ) : null
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function StatItem({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <div className="flex flex-col items-center px-3 gap-0.5">
      <span className="text-xl">{icon}</span>
      <span className="text-sm font-bold text-pomegranate-600">{value}</span>
      <span className="text-[10px] text-gray-400 text-center leading-tight">{label}</span>
    </div>
  )
}

function OverallProgressBar({ isLessonComplete }: { isLessonComplete: (id: string) => boolean }) {
  const totalItems = LEARNING_UNITS.reduce(
    (acc, u) => acc + u.lessons.length + 1,
    0,
  )
  const doneItems = LEARNING_UNITS.reduce((acc, u) => {
    const done = [
      ...u.lessons.map(l => l.lesson_id),
      u.unit_review.lesson_id,
    ].filter(id => isLessonComplete(id)).length
    return acc + done
  }, 0)
  const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0

  return (
    <div>
      <div className="flex justify-between text-[10px] text-white/60 mb-1">
        <span>{doneItems}/{totalItems} dars</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-white/70 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
