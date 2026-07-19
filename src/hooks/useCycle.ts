import { useState, useEffect, useCallback } from 'react'
import type { CycleSettings, DayLog } from '../types'
import { toISODate, calcAvgCycleLength, calcPeriodLengthFromLogs } from '../utils/cycle'

const SETTINGS_KEY = 'anor_settings'
const LOGS_KEY = 'anor_logs'

const DEFAULT_SETTINGS: CycleSettings = {
  name: '',

  lastPeriodDate: toISODate(new Date()),
  cycleLength: 28,
  periodLength: 5,
  avatar: '🌸',
  pin: '',
  periodHistory: [],
}

export function useCycle() {
  const [settings, setSettings] = useState<CycleSettings>(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY)
      return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS
    } catch {
      return DEFAULT_SETTINGS
    }
  })

  const [logs, setLogs] = useState<DayLog[]>(() => {
    try {
      const stored = localStorage.getItem(LOGS_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  const [onboardingDone, setOnboardingDone] = useState<boolean>(() => {
    try {
      return !!localStorage.getItem(SETTINGS_KEY) && !!JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}').name
    } catch {
      return false
    }
  })

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  useEffect(() => {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs))
  }, [logs])

  const updateSettings = useCallback((updates: Partial<CycleSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }))
  }, [])

  const completeOnboarding = useCallback((s: CycleSettings) => {
    setSettings(s)
    setOnboardingDone(true)
  }, [])

  const getLogForDate = useCallback((date: string): DayLog | undefined => {
    return logs.find(l => l.date === date)
  }, [logs])

  const saveLog = useCallback((log: DayLog) => {
    setLogs(prev => {
      const filtered = prev.filter(l => l.date !== log.date)
      return [...filtered, log]
    })
  }, [])

  /**
   * Mark a date as a confirmed period start.
   * Automatically recalculates cycleLength (avg gap) and periodLength
   * (flow-logged days in the previous period) from real data.
   */
  const addPeriodStart = useCallback((date: string) => {
    setSettings(prev => {
      const existing: string[] = prev.periodHistory ?? []
      // Deduplicate and sort
      const history = [...new Set([...existing, date])].sort()

      // Auto-calc cycle length from gaps between period starts
      const avgCycle = calcAvgCycleLength(history)
      const newCycleLength = avgCycle
        ? Math.max(21, Math.min(45, avgCycle))
        : prev.cycleLength

      // Auto-calc period length from flow logs of the previous period
      let newPeriodLength = prev.periodLength
      const idx = history.indexOf(date)
      if (idx >= 1) {
        const prevStart = history[idx - 1]
        const flowDays = calcPeriodLengthFromLogs(prevStart, date, logs)
        if (flowDays > 0) {
          newPeriodLength = Math.max(1, Math.min(10, flowDays))
        }
      }

      return {
        ...prev,
        lastPeriodDate: date,
        periodHistory: history,
        cycleLength: newCycleLength,
        periodLength: newPeriodLength,
      }
    })
  }, [logs])

  const todayISO = toISODate(new Date())
  const todayLog = getLogForDate(todayISO)

  return {
    settings,
    updateSettings,
    logs,
    getLogForDate,
    saveLog,
    addPeriodStart,
    onboardingDone,
    completeOnboarding,
    todayLog,
    todayISO,
  }
}
