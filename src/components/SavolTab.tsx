import { useState } from 'react'
import type { Article } from '../types'
import { ARTICLES } from '../data/content'
import { IkatBorder, PomegranateSeeds } from './UzbekPattern'

const FAQ_ARTICLE = ARTICLES.find(a => a.id === 'faq-savollar')!

const MAX_CHARS = 500
const MAX_PER_DAY = 2
const RATE_KEY = 'anor_savol_rate'

const WORKER_URL = import.meta.env.VITE_WORKER_URL as string | undefined
const TELEGRAM_CONFIGURED = !!WORKER_URL

function getTimestampsToday(): number[] {
  try {
    const raw = localStorage.getItem(RATE_KEY)
    const rec: { timestamps: number[] } = raw ? JSON.parse(raw) : { timestamps: [] }
    const cutoff = Date.now() - 24 * 60 * 60 * 1000
    return rec.timestamps.filter(t => t > cutoff)
  } catch {
    return []
  }
}

function recordSubmission() {
  const recent = getTimestampsToday()
  recent.push(Date.now())
  localStorage.setItem(RATE_KEY, JSON.stringify({ timestamps: recent }))
}

interface Props {
  onOpenArticle: (article: Article) => void
}

export function SavolTab({ onOpenArticle }: Props) {
  const [question, setQuestion] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const todayCount = getTimestampsToday().length
  const limitReached = todayCount >= MAX_PER_DAY

  const handleSend = async () => {
    if (!question.trim() || sending || limitReached || !TELEGRAM_CONFIGURED) return
    setSending(true)
    setError(null)

    const dateStr = new Date().toLocaleString('uz-UZ', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit',
    })

    const text = `📩 Yangi anonim savol\n\n${question.trim()}\n\n📅 Sana: ${dateStr}\n#anorqizlar #savol`

    try {
      const resp = await fetch(WORKER_URL!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}))
        throw new Error((err as { description?: string }).description ?? `Xato: ${resp.status}`)
      }

      recordSubmission()
      setQuestion('')
      setSent(true)
      setTimeout(() => setSent(false), 6000)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Yuborishda xato yuz berdi')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
        <IkatBorder />

        {/* Header */}
        <div className="px-5 pt-6 pb-5 text-center">
          <div className="text-5xl mb-3">💌</div>
          <h1 className="text-xl font-bold text-pomegranate-700 mb-2">Anonim savol berish</h1>
          <p className="text-sm text-gray-500 leading-relaxed px-2">
            Savolingiz mutaxassisga yuboriladi. Hech kim ismingizni bilmaydi.
          </p>
        </div>

        <div className="px-4 flex flex-col gap-3">
          {/* Textarea */}
          <div className="relative">
            <textarea
              value={question}
              onChange={e => {
                if (e.target.value.length <= MAX_CHARS) setQuestion(e.target.value)
              }}
              placeholder="Savolingizni yozing..."
              rows={6}
              disabled={limitReached || sending}
              className="w-full border border-blush-200 rounded-2xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300 resize-none bg-white disabled:opacity-50 pb-7"
            />
            <span className={`absolute bottom-3 right-4 text-xs select-none ${
              question.length >= MAX_CHARS ? 'text-red-400' : 'text-gray-300'
            }`}>
              {question.length}/{MAX_CHARS}
            </span>
          </div>

          {/* Not configured notice */}
          {!TELEGRAM_CONFIGURED && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm text-amber-700 text-center leading-relaxed">
              ⚙️ Xizmat hozircha sozlanmagan. Tez orada ishga tushiriladi.
            </div>
          )}

          {/* Rate limit */}
          {limitReached && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-sm text-amber-700 text-center leading-relaxed">
              Bugun 2 ta savol yubordingiz. Ertaga yana so'rashingiz mumkin.
            </div>
          )}

          {/* Success */}
          {sent && (
            <div className="bg-green-50 border border-green-200 rounded-2xl px-4 py-3 text-sm text-green-700 text-center leading-relaxed">
              Savolingiz qabul qilindi! Tez orada javob beramiz 💛
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-2.5 text-xs text-red-600">
              ❌ {error}
            </div>
          )}

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!question.trim() || sending || limitReached || !TELEGRAM_CONFIGURED}
            className="w-full py-3.5 rounded-2xl bg-pomegranate-500 text-white font-semibold text-sm shadow-pomegranate disabled:opacity-40 active:scale-95 transition-all"
          >
            {sending ? 'Yuborilmoqda...' : 'Yuborish'}
          </button>

          {/* Channel link */}
          <a
            href="https://t.me/anorqizlar_faq"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-sm text-pomegranate-500 font-medium py-1 hover:underline"
          >
            Javoblar kanaliga obuna bo'lish →
          </a>
        </div>

        {/* FAQ article shortcut */}
        <button
          onClick={() => onOpenArticle(FAQ_ARTICLE)}
          className="mx-4 mt-5 w-[calc(100%-2rem)] bg-white border border-blush-100 rounded-2xl px-4 py-4 shadow-sm flex items-center gap-3 active:scale-[0.98] transition-all text-left"
        >
          <span className="text-3xl leading-none">{FAQ_ARTICLE.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-pomegranate-600 mb-0.5">Savol-javob</p>
            <p className="text-sm font-bold text-gray-800 truncate">{FAQ_ARTICLE.title}</p>
            <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{FAQ_ARTICLE.summary}</p>
          </div>
          <span className="text-pomegranate-400 text-lg flex-shrink-0">›</span>
        </button>

        {/* How it works */}
        <div className="mx-4 mt-3 mb-6 bg-white border border-blush-100 rounded-2xl px-4 py-4 shadow-sm">
          <h3 className="text-sm font-semibold text-pomegranate-700 mb-3">Qanday ishlaydi?</h3>
          <div className="space-y-2.5">
            {[
              ['💌', 'Savolingizni anonim yuboring'],
              ['👩‍⚕️', 'Mutaxassis javob tayyorlaydi'],
              ['📢', "Javob Telegram kanalda e'lon qilinadi"],
            ].map(([icon, label]) => (
              <div key={label} className="flex items-start gap-2.5">
                <span className="text-base leading-none mt-0.5">{icon}</span>
                <span className="text-xs text-gray-600 leading-relaxed">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
