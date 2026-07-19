import { useState } from 'react'
import type { DayLog } from '../types'
import { SYMPTOMS, MOODS, FLOW_LEVELS } from '../data/symptomsData'
import { IkatBorder, SuzaniCorner, PomegranateSeeds, SuzaniMedallion } from './UzbekPattern'

interface Props {
  todayISO: string
  todayLog: DayLog | undefined
  onSave: (log: DayLog) => void
}

export function SymptomsTab({ todayISO, todayLog, onSave }: Props) {
  const [flow, setFlow] = useState<DayLog['flow']>(todayLog?.flow)
  const [mood, setMood] = useState<DayLog['mood']>(todayLog?.mood)
  const [symptoms, setSymptoms] = useState<string[]>(todayLog?.symptoms ?? [])
  const [notes, setNotes] = useState(todayLog?.notes ?? '')
  const [saved, setSaved] = useState(false)

  const toggleSymptom = (id: string) =>
    setSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const handleSave = () => {
    onSave({ date: todayISO, flow, mood, symptoms, notes })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const today = new Date()
  const UZ_MONTHS = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr']
  const dateStr = `${today.getDate()} ${UZ_MONTHS[today.getMonth()]} ${today.getFullYear()}`

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
      <IkatBorder />

      <div className="px-4 pt-4 pb-24 overflow-y-auto">
        {/* Header */}
        <div className="relative overflow-hidden flex items-center justify-between mb-5 min-h-[72px]">
          <SuzaniMedallion />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-pomegranate-700">Bugungi holat</h2>
            <p className="text-xs text-gray-400">{dateStr}</p>
          </div>
          <div className="relative z-10"><SuzaniCorner size={30} /></div>
        </div>

        {/* Flow */}
        <Section title="🩸 Oqim miqdori">
          <div className="grid grid-cols-4 gap-2">
            {FLOW_LEVELS.map(f => (
              <button
                key={f.id}
                onClick={() => setFlow(flow === f.id as DayLog['flow'] ? undefined : f.id as DayLog['flow'])}
                className={`py-3 rounded-2xl flex flex-col items-center gap-1 text-xs font-medium transition-all ${
                  flow === f.id ? 'bg-pomegranate-500 text-white shadow-pomegranate' : 'bg-white text-gray-600 border border-blush-200'
                }`}
              >
                <span className="text-base">{f.emoji}</span>
                <span>{f.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Mood */}
        <Section title="💭 Kayfiyat">
          <div className="grid grid-cols-5 gap-2">
            {MOODS.map(m => (
              <button
                key={m.id}
                onClick={() => setMood(mood === m.id as DayLog['mood'] ? undefined : m.id as DayLog['mood'])}
                className={`py-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${
                  mood === m.id ? 'bg-gold-500/20 border-2 border-gold-500' : 'bg-white border-2 border-transparent'
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-[10px] text-gray-600">{m.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Symptoms */}
        <Section title="🤕 Belgilar">
          <div className="flex flex-wrap gap-2">
            {SYMPTOMS.map(s => (
              <button
                key={s.id}
                onClick={() => toggleSymptom(s.id)}
                className={`px-3 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                  symptoms.includes(s.id)
                    ? 'bg-pomegranate-100 text-pomegranate-700 border border-pomegranate-300'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <span>{s.emoji}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Notes */}
        <Section title="📝 Eslatma">
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Bugun o'zingizni qanday his qildingiz? Qo'shimcha narsalar yozishingiz mumkin..."
            rows={4}
            className="w-full bg-white border border-blush-200 rounded-2xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300 resize-none"
          />
        </Section>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-semibold text-base transition-all active:scale-95 mt-2 ${
            saved
              ? 'bg-green-500 text-white'
              : 'bg-pomegranate-500 text-white shadow-pomegranate hover:bg-pomegranate-600'
          }`}
        >
          {saved ? '✓ Saqlandi!' : 'Saqlash'}
        </button>

        {/* History hint */}
        <p className="text-center text-xs text-gray-400 mt-3">
          O'tgan kunlardagi yozuvlarni ko'rish uchun Kalendarni oching
        </p>
      </div>
    </div>
  </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="text-sm font-semibold text-gray-600 mb-3">{title}</p>
      {children}
    </div>
  )
}
