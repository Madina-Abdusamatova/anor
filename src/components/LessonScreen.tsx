import { useState } from 'react'
import type { LearningLesson, UnitReview, QuizQuestion } from '../types'
import { IkatBorder, PomegranateSeeds, GoldDivider } from './UzbekPattern'

type Phase = 'content' | 'quiz' | 'complete'

interface Props {
  lesson: LearningLesson | UnitReview
  isReview: boolean
  onComplete: (seedsReward: number) => void
  onBack: () => void
}

/** Render lesson/article text: \n\n → paragraph breaks, lines ending in ":" → sub-heading */
function renderContent(text: string) {
  return text.split('\n\n').map((para, i) => {
    const trimmed = para.trim()
    if (!trimmed) return null
    if (trimmed.endsWith(':')) {
      return (
        <p key={i} className="font-bold text-pomegranate-700 text-sm mt-4 mb-1">
          {trimmed}
        </p>
      )
    }
    return (
      <p key={i} className="text-sm text-gray-700 leading-relaxed mb-3">
        {trimmed}
      </p>
    )
  })
}

// ─── Quiz question renderer ───────────────────────────────────────────────────

interface QuizProps {
  question: QuizQuestion
  questionNumber: number
  total: number
  onAnswer: (correct: boolean) => void
}

function QuizQuestion({ question, questionNumber, total, onAnswer }: QuizProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  // For ordering: array of option indices in the user's chosen sequence
  const [orderSeq, setOrderSeq] = useState<number[]>([])

  const handleMcSelect = (opt: string) => {
    if (revealed) return
    setSelected(opt)
    setRevealed(true)
    onAnswer(opt === question.correct_answer)
  }

  const handleOrderTap = (idx: number) => {
    if (revealed) return
    setOrderSeq(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx],
    )
  }

  const handleOrderCheck = () => {
    if (revealed) return
    const correct =
      question.correct_order!.length === orderSeq.length &&
      question.correct_order!.every((v, i) => v === orderSeq[i])
    setRevealed(true)
    onAnswer(correct)
  }

  // Determine ordering correctness after reveal
  const orderCorrect =
    question.type === 'ordering' && revealed
      ? question.correct_order!.every((v, i) => v === orderSeq[i])
      : false

  return (
    <div className="flex flex-col gap-3">
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-1">
        <div className="flex gap-1 flex-1">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                i < questionNumber - 1
                  ? 'bg-pomegranate-400'
                  : i === questionNumber - 1
                  ? 'bg-pomegranate-500'
                  : 'bg-blush-200'
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-gray-400 flex-shrink-0">
          {questionNumber}/{total}
        </span>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
        <p className="text-sm font-semibold text-gray-800 leading-snug">{question.question}</p>
      </div>

      {/* Options */}
      {question.type === 'ordering' ? (
        <OrderingOptions
          options={question.options}
          orderSeq={orderSeq}
          revealed={revealed}
          correct_order={question.correct_order!}
          orderCorrect={orderCorrect}
          onTap={handleOrderTap}
          onCheck={handleOrderCheck}
        />
      ) : (
        <div className="flex flex-col gap-2">
          {question.options.map(opt => {
            const isSelected = selected === opt
            const isCorrect = opt === question.correct_answer
            let style = 'bg-white border border-blush-100 text-gray-700'
            if (revealed) {
              if (isCorrect) style = 'bg-green-50 border-2 border-green-400 text-green-800'
              else if (isSelected) style = 'bg-red-50 border-2 border-red-400 text-red-800'
              else style = 'bg-white border border-blush-100 text-gray-400'
            } else if (isSelected) {
              style = 'bg-pomegranate-50 border-2 border-pomegranate-400 text-pomegranate-700'
            }
            return (
              <button
                key={opt}
                onClick={() => handleMcSelect(opt)}
                disabled={revealed}
                className={`w-full px-4 py-3 rounded-2xl text-sm font-medium text-left transition-all active:scale-95 ${style}`}
              >
                <span className="flex items-center gap-2">
                  {revealed && isCorrect && <span>✓</span>}
                  {revealed && isSelected && !isCorrect && <span>✗</span>}
                  {opt}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Feedback banner */}
      {revealed && question.type !== 'ordering' && (
        <FeedbackBanner
          correct={selected === question.correct_answer}
          correctAnswer={question.type === 'multiple_choice' ? question.correct_answer : undefined}
        />
      )}
      {revealed && question.type === 'ordering' && (
        <FeedbackBanner correct={orderCorrect} />
      )}
    </div>
  )
}

function OrderingOptions({
  options,
  orderSeq,
  revealed,
  correct_order,
  orderCorrect,
  onTap,
  onCheck,
}: {
  options: string[]
  orderSeq: number[]
  revealed: boolean
  correct_order: number[]
  orderCorrect: boolean
  onTap: (idx: number) => void
  onCheck: () => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-gray-500 text-center">
        Tartibga muvofiq tanlab boring 👆
      </p>
      {options.map((opt, idx) => {
        const posInSeq = orderSeq.indexOf(idx)
        const isSelected = posInSeq !== -1

        let border = 'border border-blush-100 bg-white text-gray-700'
        if (revealed) {
          const correctPos = correct_order.indexOf(idx)
          if (orderCorrect) {
            border = 'border-2 border-green-400 bg-green-50 text-green-800'
          } else {
            const isInRightSpot = isSelected && orderSeq.indexOf(idx) === correct_order.indexOf(idx)
            border = isInRightSpot
              ? 'border-2 border-green-400 bg-green-50 text-green-800'
              : 'border-2 border-red-300 bg-red-50 text-red-700'
            void correctPos
          }
        } else if (isSelected) {
          border = 'border-2 border-pomegranate-400 bg-pomegranate-50 text-pomegranate-700'
        }

        return (
          <button
            key={idx}
            onClick={() => onTap(idx)}
            disabled={revealed}
            className={`w-full px-4 py-3 rounded-2xl text-sm font-medium text-left transition-all active:scale-95 flex items-center gap-3 ${border}`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                isSelected
                  ? 'bg-pomegranate-500 text-white'
                  : 'bg-blush-100 text-gray-400'
              }`}
            >
              {isSelected ? posInSeq + 1 : '·'}
            </span>
            <span>{opt}</span>
            {revealed && !orderCorrect && (
              <span className="ml-auto text-xs text-gray-400">
                → {correct_order.indexOf(idx) + 1}
              </span>
            )}
          </button>
        )
      })}

      {!revealed && (
        <button
          onClick={onCheck}
          disabled={orderSeq.length !== options.length}
          className={`w-full py-3 rounded-2xl text-sm font-semibold transition-all ${
            orderSeq.length === options.length
              ? 'bg-pomegranate-500 text-white shadow-pomegranate active:scale-95'
              : 'bg-blush-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          Tekshirish
        </button>
      )}
    </div>
  )
}

function FeedbackBanner({ correct, correctAnswer }: { correct: boolean; correctAnswer?: string }) {
  return (
    <div
      className={`rounded-2xl px-4 py-3 flex items-center gap-3 ${
        correct
          ? 'bg-green-50 border border-green-200'
          : 'bg-red-50 border border-red-200'
      }`}
    >
      <span className="text-xl flex-shrink-0">{correct ? '🎉' : '💪'}</span>
      <div>
        <p className={`text-sm font-semibold ${correct ? 'text-green-700' : 'text-red-700'}`}>
          {correct ? "To'g'ri!" : "Noto'g'ri"}
        </p>
        {!correct && correctAnswer && (
          <p className="text-xs text-gray-600 mt-0.5">
            To'g'ri javob: <span className="font-semibold">{correctAnswer}</span>
          </p>
        )}
      </div>
    </div>
  )
}

// ─── Main LessonScreen ────────────────────────────────────────────────────────

export function LessonScreen({ lesson, isReview, onComplete, onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('content')
  const [questionIdx, setQuestionIdx] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [waitingForNext, setWaitingForNext] = useState(false)

  const hasContent = 'content' in lesson && !!(lesson as LearningLesson).content
  const quiz = lesson.quiz

  const handleAnswer = (correct: boolean) => {
    if (correct) setCorrectCount(c => c + 1)
    setWaitingForNext(true)
  }

  const handleNext = () => {
    setWaitingForNext(false)
    if (questionIdx + 1 >= quiz.length) {
      setPhase('complete')
      onComplete(lesson.seeds_reward)
    } else {
      setQuestionIdx(i => i + 1)
    }
  }

  // ── Content phase ──────────────────────────────────────────────────────────
  if (phase === 'content') {
    return (
      <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
        <PomegranateSeeds className="z-0" />
        <div className="relative z-10 flex flex-col min-h-full">
          <IkatBorder />

          {/* Header */}
          <div className="px-4 pt-3 flex items-center gap-3 mb-2">
            <button
              onClick={onBack}
              className="text-pomegranate-500 text-sm font-medium flex items-center gap-1"
            >
              ← Orqaga
            </button>
            <div className="flex-1" />
            <span className="text-xs bg-pomegranate-100 text-pomegranate-600 px-2.5 py-1 rounded-full font-semibold">
              +{lesson.seeds_reward} 🌱
            </span>
          </div>

          {/* Title */}
          <div className="px-4 pb-2">
            {isReview && (
              <span className="text-xs bg-gold-500/20 text-gold-700 px-2.5 py-0.5 rounded-full font-semibold mb-2 inline-block">
                Yakuniy test
              </span>
            )}
            <h1 className="text-xl font-bold text-pomegranate-700 leading-tight">{lesson.title}</h1>
          </div>

          <GoldDivider />

          {/* Content */}
          <div className="flex-1 px-4 py-2 overflow-y-auto" style={{ paddingBottom: '100px' }}>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-blush-100">
              {hasContent
                ? renderContent((lesson as LearningLesson).content)
                : (
                  <p className="text-sm text-gray-500 italic text-center py-6">
                    Testga tayyormisiz? Savollar siz uchun tayyor!
                  </p>
                )}
            </div>
          </div>

          {/* Continue button */}
          <div className="sticky bottom-0 px-4 py-4 bg-blush-50/95 backdrop-blur-sm border-t border-blush-100">
            <button
              onClick={() => setPhase('quiz')}
              className="w-full py-4 bg-pomegranate-500 text-white rounded-2xl font-bold text-base shadow-pomegranate active:scale-95 transition-all"
            >
              {hasContent ? 'Davom etish →' : 'Testni boshlash →'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── Quiz phase ─────────────────────────────────────────────────────────────
  if (phase === 'quiz') {
    const currentQ = quiz[questionIdx]
    return (
      <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
        <PomegranateSeeds className="z-0" />
        <div className="relative z-10 flex flex-col min-h-full">
          <IkatBorder />

          {/* Header */}
          <div className="px-4 pt-3 flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="text-pomegranate-500 text-sm font-medium flex items-center gap-1"
            >
              ← Chiqish
            </button>
            <div className="flex-1" />
            <span className="text-xs text-gray-400 font-medium">
              {questionIdx + 1}/{quiz.length}
            </span>
          </div>

          {/* Quiz question */}
          <div className="flex-1 px-4 overflow-y-auto" style={{ paddingBottom: '100px' }}>
            <QuizQuestion
              key={questionIdx}
              question={currentQ}
              questionNumber={questionIdx + 1}
              total={quiz.length}
              onAnswer={handleAnswer}
            />
          </div>

          {/* Next button — appears after answering */}
          {waitingForNext && (
            <div className="sticky bottom-0 px-4 py-4 bg-blush-50/95 backdrop-blur-sm border-t border-blush-100">
              <button
                onClick={handleNext}
                className="w-full py-4 bg-pomegranate-500 text-white rounded-2xl font-bold text-base shadow-pomegranate active:scale-95 transition-all"
              >
                {questionIdx + 1 < quiz.length ? 'Keyingi savol →' : "Tugatish ✓"}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── Completion phase ───────────────────────────────────────────────────────
  const accuracy = quiz.length > 0 ? Math.round((correctCount / quiz.length) * 100) : 100
  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full items-center justify-center px-6 py-12">
        <div className="text-6xl mb-4">
          {accuracy >= 70 ? '🎉' : '💪'}
        </div>
        <h2 className="text-2xl font-bold text-pomegranate-700 text-center mb-2">
          {accuracy >= 70 ? 'Barakalla!' : 'Yaxshi harakat!'}
        </h2>
        <p className="text-gray-500 text-sm text-center mb-6">
          {accuracy >= 70
            ? 'Siz bu darsni muvaffaqiyatli tamomlladingiz.'
            : "To'g'ri javoblar: " + correctCount + '/' + quiz.length}
        </p>

        {/* Seeds earned */}
        <div className="bg-white rounded-2xl px-8 py-5 shadow-sm border border-blush-100 flex flex-col items-center mb-4 w-full max-w-xs">
          <span className="text-4xl mb-2">🌱</span>
          <p className="text-3xl font-bold text-pomegranate-500">+{lesson.seeds_reward}</p>
          <p className="text-xs text-gray-400 mt-0.5">urug' qo'shildi</p>
        </div>

        {isReview && (
          <div className="bg-gold-500/10 border border-gold-500/30 rounded-2xl px-6 py-4 flex items-center gap-3 w-full max-w-xs mb-4">
            <span className="text-2xl">🏅</span>
            <div>
              <p className="text-xs text-gold-700 font-semibold">Nishon qo'lga kiritildi!</p>
              <p className="text-xs text-gold-600 mt-0.5">Birlik yakunlandi</p>
            </div>
          </div>
        )}

        {/* Accuracy */}
        <div className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-blush-100 w-full max-w-xs mb-8">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>To'g'rilik darajasi</span>
            <span className="font-bold text-pomegranate-500">{accuracy}%</span>
          </div>
          <div className="h-2 bg-blush-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-pomegranate-500 rounded-full transition-all"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>

        <button
          onClick={onBack}
          className="w-full max-w-xs py-4 bg-pomegranate-500 text-white rounded-2xl font-bold text-base shadow-pomegranate active:scale-95 transition-all"
        >
          Birlikka qaytish
        </button>
      </div>
    </div>
  )
}
