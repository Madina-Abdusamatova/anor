export type Tab = 'home' | 'calendar' | 'bilim' | 'symptoms' | 'savol' | 'profile'

export type Phase = 'period' | 'follicular' | 'ovulation' | 'luteal'

export type FlowLevel = 'spotting' | 'light' | 'medium' | 'heavy'

export type MoodType = 'happy' | 'calm' | 'sad' | 'irritable' | 'anxious'

export interface DayLog {
  date: string
  flow?: FlowLevel
  mood?: MoodType
  symptoms: string[]
  notes: string
}

export interface CycleSettings {
  name: string
  age?: number
  lastPeriodDate: string
  cycleLength: number
  periodLength: number
  avatar: string
  pin: string
  periodHistory: string[]   // ISO dates of confirmed period starts, sorted asc
}

export interface Article {
  id: string
  categoryId: string
  title: string
  emoji: string
  readTime: number
  summary: string
  content: string
  tags: string[]
  sources: string[]
}

export interface Category {
  id: string
  title: string
  emoji: string
  color: string
  bgColor: string
  description: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// ─── Learning / Bilim section ────────────────────────────────────────────────

export interface QuizQuestion {
  id: string
  type: 'multiple_choice' | 'true_false' | 'ordering'
  question: string
  options: string[]
  correct_answer?: string   // multiple_choice + true_false
  correct_order?: number[]  // ordering: indices into options giving correct sequence
}

export interface LearningLesson {
  lesson_id: string
  title: string
  content: string           // \n\n-separated paragraphs
  seeds_reward: number
  quiz: QuizQuestion[]
}

export interface UnitReview {
  lesson_id: string
  title: string
  seeds_reward: number
  quiz: QuizQuestion[]
}

export interface LearningUnit {
  unit_id: string
  unit_title: string
  badge_id: string
  badge_title: string
  lessons: LearningLesson[]
  unit_review: UnitReview
}

export interface LearningArticle {
  id: string
  category_id: string
  category_title: string
  title: string
  content: string
  always_free?: boolean
}

export interface LearningProgress {
  seeds: number
  streak: number
  lastActivityDate: string
  completedLessons: string[]
  earnedBadges: string[]
  lessonsCompletedToday: number
  lastLessonDate: string
  isPremium: boolean
}
