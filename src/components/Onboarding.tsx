import { useState } from 'react'
import type { CycleSettings } from '../types'
import { PomegranateDecoIcon, IkatBorder, PomegranateSeeds } from './UzbekPattern'
import { toISODate } from '../utils/cycle'

interface Props {
  onComplete: (settings: CycleSettings) => void
}

export function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [age, setAge] = useState<number | ''>('')
  const [lastPeriodDate, setLastPeriodDate] = useState(toISODate(new Date()))
  const [cycleLength, setCycleLength] = useState(28)
  const [periodLength, setPeriodLength] = useState(5)

  const handleFinish = () => {
    onComplete({ name, age: Number(age) || 0, lastPeriodDate, cycleLength, periodLength, avatar: '🌸', pin: '', periodHistory: [lastPeriodDate] })
  }

  return (
    <div className="min-h-screen bg-blush-50 flex flex-col max-w-sm mx-auto relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col flex-1">
      <IkatBorder />

      <div className="flex-1 flex flex-col">
        {step === 0 && <WelcomeStep onNext={() => setStep(1)} />}
        {step === 1 && <NameStep name={name} setName={setName} age={age} setAge={setAge} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
        {step === 2 && (
          <CycleStep
            lastPeriodDate={lastPeriodDate} setLastPeriodDate={setLastPeriodDate}
            cycleLength={cycleLength} setCycleLength={setCycleLength}
            periodLength={periodLength} setPeriodLength={setPeriodLength}
            name={name} onNext={() => setStep(3)} onBack={() => setStep(1)}
          />
        )}
        {step === 3 && <TermsStep onFinish={handleFinish} onBack={() => setStep(2)} />}
      </div>

      {/* Step dots — 4 steps */}
      <div className="flex justify-center gap-2 py-4">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className={`rounded-full transition-all ${
              i === step ? 'w-6 h-2 bg-pomegranate-500' : 'w-2 h-2 bg-blush-200'
            }`}
          />
        ))}
      </div>

      <IkatBorder flip />
    </div>
  </div>
  )
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
      <div className="mb-6 animate-bounce-slow">
        <PomegranateDecoIcon size={100} />
      </div>
      <h1 className="text-3xl font-bold text-pomegranate-700 mb-2">Anor</h1>
      <p className="text-pomegranate-500 font-medium mb-6">Qizlar salomatligi</p>
      <p className="text-gray-600 text-sm leading-relaxed mb-8">
        Salom! Men sizning ishonchli do'stingizman. Hayz siklingizni kuzatishga, tanangizni tushunishga va har qanday savolingizga javob berishga tayyorman.
      </p>
      <div className="bg-blush-100 rounded-2xl p-4 mb-8 text-left">
        <p className="text-xs text-pomegranate-600 font-semibold mb-2">Bu ilovada siz:</p>
        <ul className="text-xs text-gray-600 space-y-1.5">
          <li>🌸 Hayz siklini kuzatishingiz</li>
          <li>📚 Tana o'zgarishlari haqida bilishingiz</li>
          <li>💌 Mutaxassisga anonim savol yuborishingiz</li>
          <li>✏️ Har kungi holatni yozib borishingiz mumkin</li>
        </ul>
      </div>
      <button
        onClick={onNext}
        className="w-full bg-pomegranate-500 text-white rounded-2xl py-4 font-semibold text-lg shadow-pomegranate hover:bg-pomegranate-600 active:scale-95 transition-all"
      >
        Boshlash →
      </button>
    </div>
  )
}

function NameStep({
  name, setName, age, setAge, onNext, onBack
}: {
  name: string; setName: (v: string) => void
  age: number | ''; setAge: (v: number | '') => void
  onNext: () => void; onBack: () => void
}) {
  const ageNum = Number(age)
  const ageValid = age === '' || (ageNum >= 9 && ageNum <= 100)
  const canProceed = name.trim().length > 0 && age !== '' && ageNum >= 9 && ageNum <= 100

  return (
    <div className="flex-1 flex flex-col px-8 pt-12">
      <button onClick={onBack} className="text-pomegranate-400 text-sm mb-8 self-start">← Orqaga</button>
      <h2 className="text-2xl font-bold text-pomegranate-700 mb-2">Tanishaylik!</h2>
      <p className="text-gray-500 text-sm mb-8">Siz bilan tanishganimdan xursandman!</p>

      {/* Name */}
      <label className="block text-sm font-semibold text-pomegranate-600 mb-2">Ismingiz</label>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Ismingizni kiriting..."
        className="w-full border-2 border-blush-200 rounded-2xl px-4 py-4 text-gray-800 text-lg focus:border-pomegranate-400 focus:outline-none bg-white mb-5"
        autoFocus
      />

      {/* Age */}
      <label className="block text-sm font-semibold text-pomegranate-600 mb-2">Yoshingiz</label>
      <input
        type="number"
        value={age}
        min={9}
        max={100}
        onChange={e => setAge(e.target.value === '' ? '' : Number(e.target.value))}
        placeholder="Masalan: 15"
        className={`w-full border-2 rounded-2xl px-4 py-4 text-gray-800 text-lg focus:outline-none bg-white ${
          !ageValid ? 'border-red-300 focus:border-red-400' : 'border-blush-200 focus:border-pomegranate-400'
        }`}
      />
      {!ageValid && (
        <p className="text-xs text-red-500 mt-1.5">Yosh 9 dan 100 gacha bo'lishi kerak.</p>
      )}

      <div className="flex-1" />
      <button
        onClick={onNext}
        disabled={!canProceed}
        className="w-full bg-pomegranate-500 text-white rounded-2xl py-4 font-semibold text-lg shadow-pomegranate hover:bg-pomegranate-600 active:scale-95 transition-all disabled:opacity-40 mb-4"
      >
        Davom etish →
      </button>
    </div>
  )
}

function CycleStep({
  lastPeriodDate, setLastPeriodDate, cycleLength, setCycleLength,
  periodLength, setPeriodLength, name, onNext, onBack
}: {
  lastPeriodDate: string; setLastPeriodDate: (v: string) => void
  cycleLength: number; setCycleLength: (v: number) => void
  periodLength: number; setPeriodLength: (v: number) => void
  name: string; onNext: () => void; onBack: () => void
}) {
  const [cycleLocked, setCycleLocked] = useState(false)
  const [periodLocked, setPeriodLocked] = useState(false)

  return (
    <div className="flex-1 flex flex-col px-8 pt-12 overflow-y-auto pb-4">
      <button onClick={onBack} className="text-pomegranate-400 text-sm mb-6 self-start">← Orqaga</button>
      <h2 className="text-2xl font-bold text-pomegranate-700 mb-1">Salom, {name}!</h2>
      <p className="text-gray-500 text-sm mb-8">Hayz haqida bir necha savol beray.</p>

      <div className="space-y-6">
        {/* Last period date */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
          <label className="block text-sm font-semibold text-pomegranate-600 mb-2">
            🩸 Oxirgi hayzingiz qachon boshlandi?
          </label>
          <input
            type="date"
            value={lastPeriodDate}
            max={toISODate(new Date())}
            onChange={e => setLastPeriodDate(e.target.value)}
            className="w-full border border-blush-200 rounded-xl px-3 py-2.5 text-gray-700 focus:border-pomegranate-400 focus:outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">Aniq bilmasangiz, taxminiy sana kiriting.</p>
        </div>

        {/* Cycle length */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
          <label className="block text-sm font-semibold text-pomegranate-600 mb-1">📅 Hayz sikli davomiyligi</label>
          <p className="text-xs text-gray-400 mb-3">Bir hayzdan keyingisigacha</p>
          {cycleLocked ? (
            <div className="flex items-center justify-between bg-blush-50 rounded-xl px-3 py-2">
              <span className="text-sm text-pomegranate-600">✓ Standart: 28 kun</span>
              <button onClick={() => { setCycleLocked(false); setCycleLength(28) }}
                className="text-xs text-gray-400 underline">O'zgartirish</button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <input type="range" min={21} max={35} value={cycleLength}
                  onChange={e => setCycleLength(Number(e.target.value))}
                  className="flex-1 accent-pomegranate-500" />
                <span className="text-pomegranate-600 font-bold text-xl w-12 text-center">{cycleLength}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>21 kun</span><span>O'rtacha: 28</span><span>35 kun</span>
              </div>
              <button onClick={() => { setCycleLocked(true); setCycleLength(28) }}
                className="text-xs text-pomegranate-400 mt-2 underline">
                Bilmayman — standart qiymatdan foydalanaman
              </button>
            </>
          )}
        </div>

        {/* Period length */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
          <label className="block text-sm font-semibold text-pomegranate-600 mb-1">🌊 Hayz davomiyligi</label>
          <p className="text-xs text-gray-400 mb-3">Qancha kun davom etadi?</p>
          {periodLocked ? (
            <div className="flex items-center justify-between bg-blush-50 rounded-xl px-3 py-2">
              <span className="text-sm text-pomegranate-600">✓ Standart: 5 kun</span>
              <button onClick={() => { setPeriodLocked(false); setPeriodLength(5) }}
                className="text-xs text-gray-400 underline">O'zgartirish</button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <input type="range" min={2} max={8} value={periodLength}
                  onChange={e => setPeriodLength(Number(e.target.value))}
                  className="flex-1 accent-pomegranate-500" />
                <span className="text-pomegranate-600 font-bold text-xl w-12 text-center">{periodLength}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>2 kun</span><span>O'rtacha: 5</span><span>8 kun</span>
              </div>
              <button onClick={() => { setPeriodLocked(true); setPeriodLength(5) }}
                className="text-xs text-pomegranate-400 mt-2 underline">
                Bilmayman — standart qiymatdan foydalanaman
              </button>
            </>
          )}
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-pomegranate-500 text-white rounded-2xl py-4 font-semibold text-lg shadow-pomegranate hover:bg-pomegranate-600 active:scale-95 transition-all mt-6"
      >
        Davom etish →
      </button>
    </div>
  )
}

function TermsStep({ onFinish, onBack }: { onFinish: () => void; onBack: () => void }) {
  const [agreed, setAgreed] = useState(false)

  return (
    <div className="flex-1 flex flex-col px-8 pt-10 pb-4 overflow-y-auto">
      <button onClick={onBack} className="text-pomegranate-400 text-sm mb-6 self-start">← Orqaga</button>
      <h2 className="text-2xl font-bold text-pomegranate-700 mb-1">Shartlar va maxfiylik</h2>
      <p className="text-gray-500 text-sm mb-6">Ilovadan foydalanishdan oldin o'qib chiqing.</p>

      <div className="space-y-4 mb-6">
        <TermsSection icon="🔒" title="Maxfiylik (Privacy)">
          Barcha ma'lumotlar — siklингиз, belgilaringiz va yozuvlaringiz — faqat <strong>bu qurilmada</strong> saqlanadi. Hech qanday server yoki tashqi tizimga yuborilmaydi.
          {'\n\n'}Istisno: "Do'stim" AI funksiyasi uchun Anthropic API kalitingizni kiritganingizda, savollaringiz Anthropic serveriga yuboriladi.
        </TermsSection>

        <TermsSection icon="⚕️" title="Tibbiy maslahat emas">
          Anor ilovasi <strong>faqat ta'limiy va ma'lumot berish maqsadida</strong> yaratilgan. Bu ilova tibbiy tashxis, davolash yoki konsultatsiya o'rnini bosa olmaydi.
          {'\n\n'}Sog'ligingiz haqida har qanday tashvish bo'lsa, <strong>albatta ginekolog yoki umumiy amaliyot shifokoriga murojaat qiling.</strong>
        </TermsSection>

        <TermsSection icon="👤" title="Foydalanish shartlari">
          Bu ilova 9 yoshdan katta foydalanuvchilar uchun mo'ljallangan. Ilovadagi ma'lumotlardan shaxsiy bilim olish maqsadida foydalaning.
          {'\n\n'}Ilovadagi barcha maqolalar ishonchli tibbiy manbalarga asoslangan bo'lib, manba ro'yxati har bir maqola oxirida ko'rsatilgan.
        </TermsSection>
      </div>

      {/* Agreement checkbox */}
      <label className="flex items-start gap-3 cursor-pointer mb-6 bg-blush-100 rounded-2xl p-4">
        <div className="relative mt-0.5 flex-shrink-0">
          <input
            type="checkbox"
            checked={agreed}
            onChange={e => setAgreed(e.target.checked)}
            className="sr-only"
          />
          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
            agreed ? 'bg-pomegranate-500 border-pomegranate-500' : 'border-blush-300 bg-white'
          }`}>
            {agreed && <span className="text-white text-sm font-bold">✓</span>}
          </div>
        </div>
        <span className="text-sm text-gray-700 leading-relaxed">
          Men yuqoridagi shartlar va maxfiylik siyosati bilan tanishib chiqdim va roziман.
        </span>
      </label>

      <button
        onClick={onFinish}
        disabled={!agreed}
        className="w-full bg-pomegranate-500 text-white rounded-2xl py-4 font-semibold text-lg shadow-pomegranate hover:bg-pomegranate-600 active:scale-95 transition-all disabled:opacity-40"
      >
        Ilovani boshlash 🌸
      </button>
    </div>
  )
}

function TermsSection({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
      <div className="flex items-center gap-2 mb-2">
        <span>{icon}</span>
        <h3 className="font-semibold text-sm text-pomegranate-700">{title}</h3>
      </div>
      <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line">{children}</p>
    </div>
  )
}
