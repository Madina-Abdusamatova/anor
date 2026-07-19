import type { DayLog, Phase } from '../types'

export function getCurrentDayInCycle(lastPeriodDate: string, cycleLength: number): number {
  const last = new Date(lastPeriodDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  last.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((today.getTime() - last.getTime()) / 86400000)
  if (diffDays < 0) return 1
  return (diffDays % cycleLength) + 1
}

export function getCurrentPhase(dayInCycle: number, periodLength: number, cycleLength: number): Phase {
  if (dayInCycle <= periodLength) return 'period'
  const ovulationDay = cycleLength - 14  // luteal phase is always ~14 days
  if (dayInCycle < ovulationDay - 1) return 'follicular'
  if (dayInCycle <= ovulationDay + 1) return 'ovulation'
  return 'luteal'
}

export function getPhaseForDate(
  date: Date,
  lastPeriodDate: string,
  cycleLength: number,
  periodLength: number
): Phase {
  const last = new Date(lastPeriodDate)
  last.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((d.getTime() - last.getTime()) / 86400000)
  if (diffDays < 0) {
    const adj = ((diffDays % cycleLength) + cycleLength) % cycleLength
    return getCurrentPhase(adj + 1, periodLength, cycleLength)
  }
  const dayInCycle = (diffDays % cycleLength) + 1
  return getCurrentPhase(dayInCycle, periodLength, cycleLength)
}

export function getDayInCycleForDate(
  date: Date,
  lastPeriodDate: string,
  cycleLength: number
): number {
  const last = new Date(lastPeriodDate)
  last.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((d.getTime() - last.getTime()) / 86400000)
  if (diffDays < 0) return 0
  return (diffDays % cycleLength) + 1
}

export function getNextPeriodDate(lastPeriodDate: string, cycleLength: number): Date {
  const last = new Date(lastPeriodDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  last.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((today.getTime() - last.getTime()) / 86400000)
  const cyclesPassed = Math.floor(diffDays / cycleLength)
  const next = new Date(last)
  next.setDate(next.getDate() + (cyclesPassed + 1) * cycleLength)
  return next
}

export function getDaysUntilNextPeriod(lastPeriodDate: string, cycleLength: number): number {
  const nextPeriod = getNextPeriodDate(lastPeriodDate, cycleLength)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.ceil((nextPeriod.getTime() - today.getTime()) / 86400000)
}

export function phaseLabel(phase: Phase): string {
  return { period: 'Hayz', follicular: 'Follikulyar', ovulation: 'Ovulyatsiya', luteal: 'Lyuteal' }[phase]
}

export function phaseDescription(phase: Phase): string {
  return {
    period: 'Hayz davri. Tanangizga g\'amxo\'rlik qiling va yaxshi dam oling.',
    follicular: 'Energiyangiz oshmoqda. Faol va ijodiy davrdir.',
    ovulation: 'Eng faol davr. Kayfiyat yaxshi, energiya yuqori.',
    luteal: 'Dam olish vaqti. Tanangiz keyingi siklga tayyorlanmoqda.',
  }[phase]
}

export function phaseColor(phase: Phase): string {
  return { period: '#C41E3A', follicular: '#F06292', ovulation: '#D4A017', luteal: '#A0649A' }[phase]
}

export function phaseLightColor(phase: Phase): string {
  return { period: '#FFE0E6', follicular: '#FCE4EC', ovulation: '#FFF8E1', luteal: '#F3E5F5' }[phase]
}

export function toISODate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function formatUzDate(date: Date, withWeekday = false): string {
  const months = [
    'yanvar','fevral','mart','aprel','may','iyun',
    'iyul','avgust','sentabr','oktabr','noyabr','dekabr'
  ]
  const weekdays = ['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba']
  const base = `${date.getDate()} ${months[date.getMonth()]}`
  return withWeekday ? `${weekdays[date.getDay()]}, ${base}` : base
}

// ── Auto-calculation helpers ─────────────────────────────────────────────────

/** Average gap (days) between consecutive period starts. Needs ≥2 entries. */
export function calcAvgCycleLength(history: string[]): number | null {
  if (history.length < 2) return null
  const sorted = [...history].sort()
  const gaps: number[] = []
  for (let i = 1; i < sorted.length; i++) {
    const diff = Math.round(
      (new Date(sorted[i]).getTime() - new Date(sorted[i - 1]).getTime()) / 86400000
    )
    if (diff > 0) gaps.push(diff)
  }
  if (!gaps.length) return null
  return Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length)
}

/** Days with flow logged in [periodStart, nextPeriodStart). Returns 0 if no flow logged. */
export function calcPeriodLengthFromLogs(
  periodStart: string,
  nextPeriodStart: string,
  logs: DayLog[]
): number {
  return logs.filter(l => l.date >= periodStart && l.date < nextPeriodStart && l.flow).length
}

// ── Cycle health ─────────────────────────────────────────────────────────────

export interface CycleHealth {
  hasEnoughData: boolean   // true when ≥3 period starts tracked
  isNormal: boolean
  cycleLengthWarn: string | null
  periodLengthWarn: string | null
  trackedCycles: number
}

export function getCycleHealth(
  cycleLength: number,
  periodLength: number,
  periodHistory: string[]
): CycleHealth {
  const trackedCycles = Math.max(0, (periodHistory?.length ?? 0) - 1)
  if (trackedCycles < 2) {
    return { hasEnoughData: false, isNormal: true, cycleLengthWarn: null, periodLengthWarn: null, trackedCycles }
  }

  let cycleLengthWarn: string | null = null
  let periodLengthWarn: string | null = null

  if (cycleLength < 21) {
    cycleLengthWarn = `Sikl davri qisqa (${cycleLength} kun). Odatda 21–35 kun bo'ladi. Vrach bilan maslahatlashish tavsiya etiladi.`
  } else if (cycleLength > 35) {
    cycleLengthWarn = `Sikl davri uzun (${cycleLength} kun). Odatda 21–35 kun bo'ladi. Vrach bilan maslahatlashish tavsiya etiladi.`
  }

  if (periodLength < 2) {
    periodLengthWarn = `Hayz davri juda qisqa (${periodLength} kun). Odatda 2–7 kun bo'ladi.`
  } else if (periodLength > 7) {
    periodLengthWarn = `Hayz davri uzun (${periodLength} kun). Odatda 2–7 kun bo'ladi. Vrach bilan maslahatlashish tavsiya etiladi.`
  }

  return {
    hasEnoughData: true,
    isNormal: !cycleLengthWarn && !periodLengthWarn,
    cycleLengthWarn,
    periodLengthWarn,
    trackedCycles,
  }
}
