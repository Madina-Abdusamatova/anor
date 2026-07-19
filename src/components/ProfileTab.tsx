import { useState } from 'react'
import type { CycleSettings } from '../types'
import { IkatBorder, PomegranateDecoIcon, GoldDivider, PomegranateSeeds, SuzaniMedallion } from './UzbekPattern'
import { toISODate } from '../utils/cycle'

const AVATARS = ['🌸', '🍎', '🦋', '🌺', '🌹', '💐', '🫐', '🌷', '🧚', '🪷']

interface Props {
  settings: CycleSettings
  onUpdate: (updates: Partial<CycleSettings>) => void
  onPrivacyPolicy: () => void
}

export function ProfileTab({ settings, onUpdate, onPrivacyPolicy }: Props) {
  const [saved, setSaved] = useState(false)

  // PIN state
  const [pinMode, setPinMode] = useState<'view' | 'set' | 'remove'>('view')
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [currentPinInput, setCurrentPinInput] = useState('')
  const [pinError, setPinError] = useState('')

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleSetPin = () => {
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      setPinError('PIN 4 ta raqamdan iborat bo\'lishi kerak')
      return
    }
    if (newPin !== confirmPin) {
      setPinError('PIN kodlar mos kelmadi')
      return
    }
    onUpdate({ pin: newPin })
    setNewPin(''); setConfirmPin(''); setPinError(''); setPinMode('view')
  }

  const handleRemovePin = () => {
    if (currentPinInput !== settings.pin) {
      setPinError('Noto\'g\'ri PIN')
      return
    }
    onUpdate({ pin: '' })
    setCurrentPinInput(''); setPinError(''); setPinMode('view')
  }

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
      <IkatBorder />

      <div className="px-4 pt-4 pb-24 overflow-y-auto">
        {/* Avatar display */}
        <div className="relative overflow-hidden flex flex-col items-center mb-6 min-h-[120px] rounded-2xl">
          <SuzaniMedallion />
          <div className="relative z-10 flex flex-col items-center pt-2">
            <div className="w-20 h-20 rounded-full bg-blush-100 border-4 border-pomegranate-200 flex items-center justify-center text-4xl shadow-pomegranate mb-2">
              {settings.avatar || '🌸'}
            </div>
            <h2 className="text-xl font-bold text-pomegranate-700">{settings.name || 'Profil'}</h2>
            <p className="text-xs text-gray-400">Sozlamalar va ma'lumotlar</p>
          </div>
        </div>

        <GoldDivider />

        {/* Avatar picker */}
        <Section title="🎨 Avatar tanlash">
          <div className="flex gap-2 flex-wrap justify-center">
            {AVATARS.map(av => (
              <button
                key={av}
                onClick={() => onUpdate({ avatar: av })}
                className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-all ${
                  settings.avatar === av
                    ? 'bg-pomegranate-100 border-2 border-pomegranate-500 scale-110 shadow-pomegranate'
                    : 'bg-white border-2 border-transparent hover:border-blush-200'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
        </Section>

        <GoldDivider />

        {/* Name */}
        <Section title="👤 Ismingiz">
          <input
            type="text"
            value={settings.name}
            onChange={e => onUpdate({ name: e.target.value })}
            placeholder="Ismingizni kiriting..."
            className="w-full bg-white border border-blush-200 rounded-2xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300"
          />
        </Section>

        <GoldDivider />

        {/* Age */}
        <Section title="🎂 Yoshingiz">
          <input
            type="number"
            value={settings.age || ''}
            min={9}
            max={100}
            onChange={e => onUpdate({ age: e.target.value === '' ? undefined : Number(e.target.value) })}
            placeholder="Masalan: 15"
            className="w-full bg-white border border-blush-200 rounded-2xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300"
          />
        </Section>

        <GoldDivider />

        {/* Cycle settings */}
        <Section title="🌸 Hayz ma'lumotlari">
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Oxirgi hayz boshlanishi</label>
              <input
                type="date"
                value={settings.lastPeriodDate}
                max={toISODate(new Date())}
                onChange={e => onUpdate({ lastPeriodDate: e.target.value })}
                className="w-full bg-white border border-blush-200 rounded-2xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300"
              />
            </div>
            {(() => {
              const trackedCycles = Math.max(0, (settings.periodHistory?.length ?? 0) - 1)
              const isAutoTracked = trackedCycles >= 2
              return (
                <>
                  {isAutoTracked && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-1">
                      <span className="text-green-600 text-sm">📊</span>
                      <p className="text-xs text-green-700">
                        <span className="font-semibold">Avtomatik hisoblandi</span> — {trackedCycles} ta sikl kuzatildi.
                        Quyidagi qiymatlarni o'zgartirishingiz mumkin.
                      </p>
                    </div>
                  )}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs text-gray-500">Sikl davomiyligi</label>
                      <div className="flex items-center gap-1.5">
                        {isAutoTracked && (
                          <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">auto</span>
                        )}
                        <span className="text-sm font-bold text-pomegranate-500">{settings.cycleLength} kun</span>
                      </div>
                    </div>
                    <input type="range" min={21} max={45} value={settings.cycleLength}
                      onChange={e => onUpdate({ cycleLength: Number(e.target.value) })}
                      className="w-full accent-pomegranate-500" />
                    <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                      <span>21</span><span>O'rtacha: 28</span><span>45</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs text-gray-500">Hayz davomiyligi</label>
                      <div className="flex items-center gap-1.5">
                        {isAutoTracked && (
                          <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">auto</span>
                        )}
                        <span className="text-sm font-bold text-pomegranate-500">{settings.periodLength} kun</span>
                      </div>
                    </div>
                    <input type="range" min={2} max={10} value={settings.periodLength}
                      onChange={e => onUpdate({ periodLength: Number(e.target.value) })}
                      className="w-full accent-pomegranate-500" />
                    <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                      <span>2</span><span>O'rtacha: 5</span><span>10</span>
                    </div>
                  </div>
                </>
              )
            })()}
          </div>
        </Section>

        <GoldDivider />

        {/* PIN */}
        <Section title="🔐 PIN-himoya">
          <p className="text-xs text-gray-500 mb-3 leading-relaxed">
            Ilovani 4 xonali PIN bilan himoya qiling. Sahifa yangilanganda PIN so'raladi.
          </p>

          {pinMode === 'view' && (
            settings.pin ? (
              <div className="space-y-2">
                <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2 flex items-center gap-2">
                  <span className="text-green-600 text-sm">🔒</span>
                  <span className="text-sm text-green-700">PIN faol — ••••</span>
                </div>
                <button onClick={() => { setPinMode('remove'); setPinError('') }}
                  className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-medium">
                  PIN o'chirish
                </button>
              </div>
            ) : (
              <button onClick={() => { setPinMode('set'); setPinError('') }}
                className="w-full py-2.5 rounded-xl bg-pomegranate-50 text-pomegranate-600 border border-pomegranate-200 text-sm font-medium">
                + PIN o'rnatish
              </button>
            )
          )}

          {pinMode === 'set' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Yangi PIN (4 ta raqam)</label>
                <input type="password" inputMode="numeric" maxLength={4}
                  value={newPin} onChange={e => setNewPin(e.target.value.replace(/\D/g,'').slice(0,4))}
                  placeholder="••••"
                  className="w-full bg-white border border-blush-200 rounded-xl px-4 py-2.5 text-center text-xl tracking-widest focus:outline-none focus:border-pomegranate-300" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Tasdiqlash</label>
                <input type="password" inputMode="numeric" maxLength={4}
                  value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/\D/g,'').slice(0,4))}
                  placeholder="••••"
                  className="w-full bg-white border border-blush-200 rounded-xl px-4 py-2.5 text-center text-xl tracking-widest focus:outline-none focus:border-pomegranate-300" />
              </div>
              {pinError && <p className="text-xs text-red-500">{pinError}</p>}
              <div className="flex gap-2">
                <button onClick={() => { setPinMode('view'); setNewPin(''); setConfirmPin(''); setPinError('') }}
                  className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm">Bekor</button>
                <button onClick={handleSetPin}
                  className="flex-1 py-2.5 rounded-xl bg-pomegranate-500 text-white text-sm font-semibold">Saqlash</button>
              </div>
            </div>
          )}

          {pinMode === 'remove' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Amaldagi PINni kiriting</label>
                <input type="password" inputMode="numeric" maxLength={4}
                  value={currentPinInput} onChange={e => setCurrentPinInput(e.target.value.replace(/\D/g,'').slice(0,4))}
                  placeholder="••••"
                  className="w-full bg-white border border-blush-200 rounded-xl px-4 py-2.5 text-center text-xl tracking-widest focus:outline-none focus:border-pomegranate-300" />
              </div>
              {pinError && <p className="text-xs text-red-500">{pinError}</p>}
              <div className="flex gap-2">
                <button onClick={() => { setPinMode('view'); setCurrentPinInput(''); setPinError('') }}
                  className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm">Bekor</button>
                <button onClick={handleRemovePin}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold">O'chirish</button>
              </div>
            </div>
          )}
        </Section>

        <GoldDivider />

        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-semibold text-sm transition-all active:scale-95 ${
            saved ? 'bg-green-500 text-white' : 'bg-pomegranate-500 text-white shadow-pomegranate'
          }`}
        >
          {saved ? '✓ Saqlandi!' : 'Saqlash'}
        </button>

        <GoldDivider />

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100 mt-2">
          <div className="flex items-center gap-3 mb-3">
            <PomegranateDecoIcon size={32} />
            <div>
              <p className="font-bold text-pomegranate-700 text-sm">Anor — Qizlar salomatligi</p>
              <p className="text-xs text-gray-400">Versiya 1.1</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Barcha ma'lumotlar qurilmangizda saqlanadi. Maxfiyligingiz bizning ustuvor yo'nalishimiz.
          </p>
        </div>

        <div className="mt-4 bg-gold-500/10 border border-gold-500/25 rounded-2xl p-4">
          <p className="text-[10px] text-gold-700 leading-relaxed text-center">
            ⚕️ Bu ilova tibbiy maslahat emas. Sog'ligingiz haqida savollar bo'lsa, albatta shifokorga murojaat qiling.
          </p>
        </div>

        <button
          onClick={onPrivacyPolicy}
          className="w-full mt-3 py-3 rounded-2xl border border-blush-200 text-xs text-gray-400 text-center"
        >
          🔒 Maxfiylik siyosati
        </button>
      </div>
    </div>
  </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="my-4">
      <p className="text-xs font-semibold text-gray-500 mb-3">{title}</p>
      {children}
    </div>
  )
}
