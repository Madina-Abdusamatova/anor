import { useState } from 'react'
import type { DayLog, Phase } from '../types'
import { getPhaseForDate, getDayInCycleForDate, phaseColor, toISODate } from '../utils/cycle'
import { IkatBorder, PomegranateSeeds, SuzaniMedallion } from './UzbekPattern'
import { FLOW_LEVELS, MOODS, SYMPTOMS } from '../data/symptomsData'

const UZ_MONTHS = [
  'Yanvar','Fevral','Mart','Aprel','May','Iyun',
  'Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr',
]
const UZ_DAYS = ['Du','Se','Ch','Pa','Ju','Sh','Ya']

import type { CycleSettings } from '../types'

interface Props {
  settings: CycleSettings
  logs: DayLog[]
  onSaveLog: (log: DayLog) => void
  onPeriodStart: (date: string) => void
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfWeek(year: number, month: number) {
  const d = new Date(year, month, 1).getDay()
  return d === 0 ? 6 : d - 1 // Monday=0
}

export function CalendarTab({ settings, logs, onSaveLog, onPeriodStart }: Props) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDow = getFirstDayOfWeek(viewYear, viewMonth)
  const todayISO = toISODate(today)

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const getDayInfo = (day: number) => {
    const date = new Date(viewYear, viewMonth, day)
    const iso = toISODate(date)
    const phase = getPhaseForDate(date, settings.lastPeriodDate, settings.cycleLength, settings.periodLength)
    const log = logs.find(l => l.date === iso)
    const isPast = date <= today
    const isToday = iso === todayISO
    return { iso, phase, log, isPast, isToday }
  }

  const selectedLog = selectedDate ? logs.find(l => l.date === selectedDate) : undefined

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
      <IkatBorder />

      <div className="px-4 pt-4">
        {/* Month navigation */}
        <div className="relative overflow-hidden flex items-center justify-between mb-4 min-h-[52px]">
          <SuzaniMedallion />
          <button onClick={prevMonth} className="relative z-10 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-pomegranate-500 text-lg">
            ‹
          </button>
          <h2 className="relative z-10 text-lg font-bold text-pomegranate-700">
            {UZ_MONTHS[viewMonth]} {viewYear}
          </h2>
          <button onClick={nextMonth} className="relative z-10 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-pomegranate-500 text-lg">
            ›
          </button>
        </div>

        {/* Phase legend */}
        <div className="flex gap-3 mb-3 flex-wrap">
          {([['period','Hayz'],['follicular','Follikulyar'],['ovulation','Ovulyatsiya'],['luteal','Lyuteal']] as [Phase,string][]).map(([p,l]) => (
            <div key={p} className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: phaseColor(p) }} />
              <span className="text-[10px] text-gray-500">{l}</span>
            </div>
          ))}
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {UZ_DAYS.map(d => (
            <div key={d} className="text-center text-[10px] font-semibold text-gray-400 py-2">{d}</div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-y-2">
          {/* Empty cells */}
          {Array.from({ length: firstDow }).map((_, i) => <div key={`e${i}`} />)}

          {/* Day cells */}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
            const { iso, phase, log, isPast, isToday } = getDayInfo(day)
            const isSelected = selectedDate === iso
            const bg = isPast || isToday ? phaseColor(phase) : 'transparent'
            const border = isToday ? phaseColor(phase) : isSelected ? phaseColor(phase) : 'transparent'

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(isSelected ? null : iso)}
                className="relative flex flex-col items-center py-0.5"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{
                    backgroundColor: isPast || isToday ? `${bg}22` : 'transparent',
                    border: `2px solid ${isSelected || isToday ? border : 'transparent'}`,
                  }}
                >
                  <span className={`text-sm font-medium ${isToday ? 'font-bold' : ''}`}
                    style={{ color: isPast || isToday ? phaseColor(phase) : '#ccc' }}>
                    {day}
                  </span>
                </div>
                {/* Pen-stroke underline instead of colored dots */}
                {log && <div className="w-4 h-0.5 rounded-full bg-pomegranate-400 opacity-55 mt-0.5" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Day detail / log form */}
      {selectedDate && (
        <DayLogSheet
          date={selectedDate}
          log={selectedLog}
          phase={getPhaseForDate(new Date(selectedDate), settings.lastPeriodDate, settings.cycleLength, settings.periodLength)}
          dayInCycle={getDayInCycleForDate(new Date(selectedDate), settings.lastPeriodDate, settings.cycleLength)}
          onSave={log => { onSaveLog(log); }}
          onPeriodStart={onPeriodStart}
          onClose={() => setSelectedDate(null)}
        />
      )}
      </div>
    </div>
  )
}

function DayLogSheet({ date, log, phase, dayInCycle, onSave, onPeriodStart, onClose }: {
  date: string; log: DayLog | undefined; phase: Phase; dayInCycle: number
  onSave: (log: DayLog) => void; onPeriodStart: (date: string) => void; onClose: () => void
}) {
  const [flow, setFlow] = useState<DayLog['flow']>(log?.flow)
  const [mood, setMood] = useState<DayLog['mood']>(log?.mood)
  const [symptoms, setSymptoms] = useState<string[]>(log?.symptoms ?? [])
  const [notes, setNotes] = useState(log?.notes ?? '')
  const [logPeriodStart, setLogPeriodStart] = useState(false)

  const toggleSymptom = (id: string) =>
    setSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const handleSave = () => {
    if (logPeriodStart) {
      onPeriodStart(date)
    }
    onSave({ date, flow, mood, symptoms, notes })
    onClose()
  }

  const [d, m, y] = [new Date(date).getDate(), new Date(date).getMonth(), new Date(date).getFullYear()]
  const dateLabel = `${d} ${UZ_MONTHS[m]} ${y} — ${dayInCycle}-kun`

  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-end pb-[72px]" onClick={onClose}>
      <div
        className="w-full bg-white rounded-t-3xl p-5 pb-6 max-h-[80vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: phaseColor(phase) }} />
          <p className="font-semibold text-gray-700 text-sm">{dateLabel}</p>
        </div>

        {/* Period start toggle */}
        <button
          onClick={() => setLogPeriodStart(v => !v)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl mb-4 transition-all ${
            logPeriodStart
              ? 'bg-pomegranate-500 text-white'
              : 'bg-blush-50 text-pomegranate-700 border border-pomegranate-200'
          }`}
        >
          <span className="text-xl">🩸</span>
          <div className="text-left">
            <p className="text-sm font-semibold">Hayz boshlandi</p>
            <p className={`text-xs ${logPeriodStart ? 'text-white/80' : 'text-gray-400'}`}>
              Bu sana davr hisobini qayta boshlaydi
            </p>
          </div>
          <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            logPeriodStart ? 'border-white bg-white' : 'border-pomegranate-300'
          }`}>
            {logPeriodStart && <div className="w-2.5 h-2.5 rounded-full bg-pomegranate-500" />}
          </div>
        </button>

        {/* Flow */}
        <p className="text-xs font-semibold text-gray-500 mb-2">Oqim miqdori</p>
        <div className="flex gap-2 mb-4">
          {FLOW_LEVELS.map(f => (
            <button key={f.id} onClick={() => setFlow(flow === f.id as DayLog['flow'] ? undefined : f.id as DayLog['flow'])}
              className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${
                flow === f.id ? 'bg-pomegranate-500 text-white' : 'bg-blush-50 text-gray-600'
              }`}>
              <div>{f.emoji}</div>
              <div>{f.label}</div>
            </button>
          ))}
        </div>

        {/* Mood */}
        <p className="text-xs font-semibold text-gray-500 mb-2">Kayfiyat</p>
        <div className="flex gap-2 mb-4">
          {MOODS.map(m => (
            <button key={m.id} onClick={() => setMood(mood === m.id as DayLog['mood'] ? undefined : m.id as DayLog['mood'])}
              className={`flex-1 py-2 rounded-xl text-center transition-all ${
                mood === m.id ? 'bg-gold-500 text-white' : 'bg-blush-50'
              }`}>
              <div className="text-lg">{m.emoji}</div>
              <div className="text-[9px] text-gray-600">{m.label}</div>
            </button>
          ))}
        </div>

        {/* Symptoms */}
        <p className="text-xs font-semibold text-gray-500 mb-2">Belgilar</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {SYMPTOMS.map(s => (
            <button key={s.id} onClick={() => toggleSymptom(s.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                symptoms.includes(s.id) ? 'bg-pomegranate-100 text-pomegranate-700 border border-pomegranate-300' : 'bg-gray-100 text-gray-600'
              }`}>
              {s.emoji} {s.label}
            </button>
          ))}
        </div>

        {/* Notes */}
        <p className="text-xs font-semibold text-gray-500 mb-2">Eslatma</p>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Qo'shimcha yozuvlar..."
          rows={2}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300 mb-4 resize-none"
        />

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-600 font-medium text-sm">
            Bekor
          </button>
          <button onClick={handleSave} className="flex-1 py-3 rounded-2xl bg-pomegranate-500 text-white font-semibold text-sm shadow-pomegranate">
            Saqlash ✓
          </button>
        </div>
      </div>
    </div>
  )
}
