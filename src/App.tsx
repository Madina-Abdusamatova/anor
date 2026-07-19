import { useState, useEffect } from 'react'
import type { Tab } from './types'
import type { Article } from './types'
import { useCycle } from './hooks/useCycle'
import { Onboarding } from './components/Onboarding'
import { Navigation } from './components/Navigation'
import { HomeTab } from './components/HomeTab'
import { CalendarTab } from './components/CalendarTab'
import { SymptomsTab } from './components/SymptomsTab'
import { SavolTab } from './components/SavolTab'
import { ProfileTab } from './components/ProfileTab'
import { BilimTab } from './components/BilimTab'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { ArticleDetail } from './components/ArticleDetail'
import { IkatBorder } from './components/UzbekPattern'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [sessionUnlocked, setSessionUnlocked] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [previewArticle, setPreviewArticle] = useState<Article | null>(null)
  const {
    settings, updateSettings, logs, saveLog, addPeriodStart,
    onboardingDone, completeOnboarding, todayLog, todayISO,
  } = useCycle()

  // Lock the session whenever the app is backgrounded
  useEffect(() => {
    if (!settings.pin) return
    const handleVisibility = () => {
      if (document.hidden) setSessionUnlocked(false)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [settings.pin])

  if (!onboardingDone) {
    return <Onboarding onComplete={completeOnboarding} />
  }

  // PIN gate — only if PIN is set and session not yet unlocked
  if (settings.pin && !sessionUnlocked) {
    return (
      <PinGate
        correctPin={settings.pin}
        onUnlock={() => setSessionUnlocked(true)}
        userName={settings.name}
        avatar={settings.avatar}
      />
    )
  }

  if (showPrivacy) {
    return (
      <div className="max-w-sm mx-auto min-h-screen relative bg-blush-50 flex flex-col">
        <PrivacyPolicy onBack={() => setShowPrivacy(false)} />
      </div>
    )
  }

  // Article opened from home dashboard — full-screen reader, back returns to home
  if (previewArticle) {
    return (
      <div className="max-w-sm mx-auto min-h-screen relative bg-blush-50 flex flex-col">
        <ArticleDetail article={previewArticle} onBack={() => setPreviewArticle(null)} />
      </div>
    )
  }

  return (
    <div className="max-w-sm mx-auto min-h-screen relative bg-blush-50 flex flex-col">
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: '72px' }}>
        {activeTab === 'home' && (
          <HomeTab
            settings={settings}
            todayLog={todayLog}
            onLogToday={() => setActiveTab('symptoms')}
            onOpenArticle={setPreviewArticle}
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarTab settings={settings} logs={logs} onSaveLog={saveLog} onPeriodStart={addPeriodStart} />
        )}
        {activeTab === 'bilim' && <BilimTab />}
        {activeTab === 'symptoms' && (
          <SymptomsTab todayISO={todayISO} todayLog={todayLog} onSave={saveLog} />
        )}
        {activeTab === 'savol' && <SavolTab onOpenArticle={setPreviewArticle} />}
        {activeTab === 'profile' && (
          <ProfileTab settings={settings} onUpdate={updateSettings} onPrivacyPolicy={() => setShowPrivacy(true)} />
        )}
      </div>
      <Navigation active={activeTab} onChange={setActiveTab} />
    </div>
  )
}

/** PIN Gate — shown when PIN is set and session is not yet unlocked */
function PinGate({ correctPin, onUnlock, userName, avatar }: {
  correctPin: string; onUnlock: () => void; userName: string; avatar: string
}) {
  const [entered, setEntered] = useState('')
  const [shake, setShake] = useState(false)
  const [error, setError] = useState(false)

  const handleDigit = (d: string) => {
    if (entered.length >= 4) return
    const next = entered + d
    setEntered(next)
    setError(false)
    if (next.length === 4) {
      if (next === correctPin) {
        onUnlock()
      } else {
        setShake(true)
        setError(true)
        setTimeout(() => { setEntered(''); setShake(false) }, 600)
      }
    }
  }

  const handleBackspace = () => setEntered(e => e.slice(0, -1))

  const digits = [['1','2','3'],['4','5','6'],['7','8','9'],['←','0','✓']]

  return (
    <div className="max-w-sm mx-auto min-h-screen bg-blush-50 flex flex-col">
      <IkatBorder />
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="text-4xl mb-3">{avatar || '🌸'}</div>
        <h2 className="text-xl font-bold text-pomegranate-700 mb-1">Xush kelibsiz, {userName || 'do\'stim'}!</h2>
        <p className="text-sm text-gray-500 mb-8">PIN kodingizni kiriting</p>

        {/* PIN dots */}
        <div className={`flex gap-4 mb-8 transition-transform ${shake ? 'animate-shake' : ''}`}>
          {[0,1,2,3].map(i => (
            <div key={i} className={`w-4 h-4 rounded-full border-2 transition-all ${
              i < entered.length
                ? 'bg-pomegranate-500 border-pomegranate-500'
                : 'bg-transparent border-pomegranate-300'
            }`} />
          ))}
        </div>

        {error && <p className="text-xs text-red-500 mb-4">Noto'g'ri PIN. Qayta urinib ko'ring.</p>}

        {/* Numpad */}
        <div className="grid grid-cols-3 gap-3 w-56">
          {digits.flat().map(d => (
            <button
              key={d}
              onClick={() => d === '←' ? handleBackspace() : d === '✓' ? undefined : handleDigit(d)}
              className={`h-14 rounded-2xl text-xl font-semibold flex items-center justify-center transition-all active:scale-90 ${
                d === '←' || d === '✓'
                  ? 'bg-blush-100 text-pomegranate-500'
                  : 'bg-white text-gray-700 shadow-sm border border-blush-100'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
      <IkatBorder flip />

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.5s ease-in-out; }
      `}</style>
    </div>
  )
}

