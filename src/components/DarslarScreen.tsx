import { useState } from 'react'
import { LEARNING_UNITS } from '../data/learningUnits'
import type { LearningLesson, UnitReview } from '../types'
import { IkatBorder, PomegranateSeeds, GoldDivider } from './UzbekPattern'
import { FREE_DAILY_LIMIT } from '../hooks/useLearning'

interface Props {
  completedLessons: string[]
  earnedBadges: string[]
  canDoLesson: boolean
  lessonsCompletedToday: number
  isPremium: boolean
  onStartLesson: (lesson: LearningLesson | UnitReview, unitId: string, isReview: boolean) => void
  onBack: () => void
}

export function DarslarScreen({
  completedLessons,
  earnedBadges,
  canDoLesson,
  isPremium,
  onStartLesson,
  onBack,
}: Props) {
  const [expandedUnit, setExpandedUnit] = useState<string | null>(null)

  const unitProgress = (unitId: string) => {
    const unit = LEARNING_UNITS.find(u => u.unit_id === unitId)
    if (!unit) return { done: 0, total: 0 }
    const total = unit.lessons.length + 1 // lessons + review
    const done = [
      ...unit.lessons.map(l => l.lesson_id),
      unit.unit_review.lesson_id,
    ].filter(id => completedLessons.includes(id)).length
    return { done, total }
  }

  const isUnitComplete = (unitId: string) => {
    const { done, total } = unitProgress(unitId)
    return done === total
  }

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
        <IkatBorder />

        {/* Header */}
        <div className="px-4 pt-3 pb-4">
          <button
            onClick={onBack}
            className="text-pomegranate-500 text-sm font-medium flex items-center gap-1 mb-3"
          >
            ← Orqaga
          </button>
          <h1 className="text-xl font-bold text-pomegranate-700">Darslar</h1>
          <p className="text-xs text-gray-400 mt-0.5">Barcha birliklar — davom eting</p>
        </div>

        {/* Daily limit notice */}
        {!canDoLesson && !isPremium && (
          <div className="mx-4 mb-4 bg-gold-500/10 border border-gold-500/30 rounded-2xl p-4">
            <p className="text-xs text-gold-700 font-semibold mb-1">
              🌟 Bugunlik darslar tugadi
            </p>
            <p className="text-xs text-gold-600 leading-relaxed">
              Har kuni {FREE_DAILY_LIMIT} ta dars bepul. Ertaga yana davom etishingiz mumkin.{' '}
              Maqolalarni o'qish esa cheklanmagan.
            </p>
          </div>
        )}

        <GoldDivider />

        {/* Unit list */}
        <div className="flex-1 px-4 pb-6 overflow-y-auto space-y-3 mt-2">
          {LEARNING_UNITS.map((unit, unitIndex) => {
            const { done, total } = unitProgress(unit.unit_id)
            const pct = total > 0 ? Math.round((done / total) * 100) : 0
            const hasBadge = earnedBadges.includes(unit.badge_id)
            const isExpanded = expandedUnit === unit.unit_id

            return (
              <div key={unit.unit_id} className="bg-white rounded-2xl shadow-sm border border-blush-100 overflow-hidden">
                {/* Unit header */}
                <button
                  onClick={() =>
                    setExpandedUnit(isExpanded ? null : unit.unit_id)
                  }
                  className="w-full flex items-center gap-3 p-4 text-left"
                >
                  {/* Unit number / badge */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0 ${
                      hasBadge
                        ? 'bg-gold-500/20 text-gold-700'
                        : isUnitComplete(unit.unit_id)
                        ? 'bg-green-100 text-green-600'
                        : 'bg-pomegranate-100 text-pomegranate-600'
                    }`}
                  >
                    {hasBadge ? '🏅' : unitIndex + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-800 leading-tight">{unit.unit_title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {done}/{total} dars
                      {hasBadge && (
                        <span className="ml-2 text-gold-600 font-semibold">· {unit.badge_title}</span>
                      )}
                    </p>
                    {/* Progress bar */}
                    <div className="h-1.5 bg-blush-100 rounded-full mt-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          pct === 100 ? 'bg-green-400' : 'bg-pomegranate-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <span className="text-gray-300 text-lg flex-shrink-0 ml-1">
                    {isExpanded ? '▲' : '▽'}
                  </span>
                </button>

                {/* Expanded lesson list */}
                {isExpanded && (
                  <div className="border-t border-blush-100">
                    {unit.lessons.map((lesson, lessonIndex) => {
                      const isDone = completedLessons.includes(lesson.lesson_id)
                      const locked = !canDoLesson && !isDone
                      return (
                        <LessonRow
                          key={lesson.lesson_id}
                          label={`${lessonIndex + 1}. ${lesson.title}`}
                          isDone={isDone}
                          locked={locked}
                          onClick={() => onStartLesson(lesson, unit.unit_id, false)}
                        />
                      )
                    })}

                    {/* Unit review — locked until all lessons done */}
                    {(() => {
                      const allLessonsDone = unit.lessons.every(l =>
                        completedLessons.includes(l.lesson_id),
                      )
                      const reviewDone = completedLessons.includes(unit.unit_review.lesson_id)
                      const reviewLocked = !allLessonsDone || (!canDoLesson && !reviewDone)
                      return (
                        <LessonRow
                          key={unit.unit_review.lesson_id}
                          label={`⭐ ${unit.unit_review.title}`}
                          isDone={reviewDone}
                          locked={reviewLocked}
                          isReview
                          onClick={() => onStartLesson(unit.unit_review, unit.unit_id, true)}
                        />
                      )
                    })()}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function LessonRow({
  label,
  isDone,
  locked,
  isReview = false,
  onClick,
}: {
  label: string
  isDone: boolean
  locked: boolean
  isReview?: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={locked ? undefined : onClick}
      disabled={locked}
      className={`w-full flex items-center gap-3 px-4 py-3 text-left border-b border-blush-50 last:border-b-0 transition-all ${
        locked ? 'opacity-40 cursor-not-allowed' : 'active:bg-blush-50'
      }`}
    >
      {/* Status icon */}
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
          isDone
            ? 'bg-green-100 text-green-600'
            : isReview
            ? 'bg-gold-500/20 text-gold-700'
            : 'bg-blush-100 text-pomegranate-400'
        }`}
      >
        {isDone ? '✓' : locked ? '🔒' : isReview ? '⭐' : '○'}
      </div>
      <p
        className={`text-sm flex-1 ${
          isDone ? 'text-gray-400 line-through' : isReview ? 'text-gold-700 font-semibold' : 'text-gray-700'
        }`}
      >
        {isReview ? label.replace('⭐ ', '') : label}
      </p>
      {!locked && !isDone && (
        <span className="text-gray-300 text-base flex-shrink-0">›</span>
      )}
    </button>
  )
}
