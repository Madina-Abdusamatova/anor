import { CATEGORIES } from '../data/content'
import type { Article } from '../types'
import { IkatBorder, PomegranateSeeds, SuzaniMedallion } from './UzbekPattern'

interface Props {
  article: Article
  onBack: () => void
}

function renderContent(content: string) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let key = 0

  for (const line of lines) {
    if (!line.trim()) {
      elements.push(<div key={key++} className="h-3" />)
      continue
    }

    if (line.startsWith('**') && line.endsWith('**') && !line.slice(2, -2).includes('**')) {
      elements.push(
        <h3 key={key++} className="font-bold text-pomegranate-700 text-base mt-4 mb-1">
          {line.slice(2, -2)}
        </h3>
      )
      continue
    }

    if (line.startsWith('---')) {
      elements.push(<hr key={key++} className="border-blush-200 my-4" />)
      continue
    }

    // Inline bold
    const parts = line.split(/(\*\*[^*]+\*\*)/)
    const rendered = parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-pomegranate-700">{part.slice(2, -2)}</strong>
      }
      return part
    })

    if (line.startsWith('•')) {
      elements.push(
        <div key={key++} className="flex gap-2 mb-1.5">
          <span className="text-pomegranate-400 mt-0.5">•</span>
          <p className="text-sm text-gray-700 leading-relaxed flex-1">{rendered.map((r) =>
            typeof r === 'string' ? r.slice(1).trimStart() : r
          )}</p>
        </div>
      )
    } else if (/^[🌱🌸🌼🌻🌹🔵🟤🔴🟣🩷⚫🟡🚨⚠️✅❌📏🌿⚖️🚿🧼💆🦷💅👗🌡️🚶💆💊🫖📵🌡️⏰📚🥛🥩🐟🥦💧✍️🎵🏃🗣️😌📓🚫📱💪🙏👗📵🌡️⏰📚🌙]/.test(line)) {
      elements.push(
        <p key={key++} className="text-sm text-gray-700 leading-relaxed mb-1.5">{rendered}</p>
      )
    } else {
      elements.push(
        <p key={key++} className="text-sm text-gray-700 leading-relaxed mb-1.5">{rendered}</p>
      )
    }
  }

  return elements
}

export function ArticleDetail({ article, onBack }: Props) {
  const category = CATEGORIES.find(c => c.id === article.categoryId)

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
      <IkatBorder />

      {/* Header */}
      <div
        className="px-4 pt-4 pb-6 relative overflow-hidden"
        style={{ backgroundColor: category?.bgColor ?? '#FFE8ED' }}
      >
        <SuzaniMedallion />
        <div className="relative z-10">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-sm font-medium mb-4"
            style={{ color: category?.color ?? '#C41E3A' }}
          >
            ← Orqaga
          </button>

          <div className="flex gap-3 items-start">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-white shadow-sm"
            >
              {article.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white"
                  style={{ color: category?.color }}>
                  {category?.emoji} {category?.title}
                </span>
                <span className="text-[10px] text-gray-500">{article.readTime} daqiqa</span>
              </div>
              <h1 className="text-xl font-bold" style={{ color: category?.color ?? '#C41E3A' }}>
                {article.title}
              </h1>
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-3 leading-relaxed">{article.summary}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-5 pb-24 overflow-y-auto">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-blush-100">
          {renderContent(article.content)}
        </div>

        {/* Tags */}
        <div className="mt-4">
          <p className="text-xs text-gray-400 mb-2">Teglar</p>
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-blush-100 text-pomegranate-500 text-xs rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Sources / Manbalar */}
        {article.sources && article.sources.length > 0 && (
          <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
            <p className="text-xs font-semibold text-gray-500 mb-2">📚 Manbalar</p>
            <ul className="space-y-1.5">
              {article.sources.map((src, i) => (
                <li key={i} className="text-xs text-gray-500 flex gap-2 items-start">
                  <span className="text-gold-600 flex-shrink-0">•</span>
                  {src}
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-gray-400 mt-3 italic">
              Ushbu maqola umumiy ta'limiy maqsadda yuqoridagi ishonchli tibbiy manbalarga asoslangan holda yozilgan.
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-5 bg-gold-500/10 border border-gold-500/30 rounded-2xl p-4">
          <p className="text-xs text-gold-700 leading-relaxed">
            ⚠️ Bu ma'lumot umumiy ma'lumot maqsadida berilgan. Agar sog'lig'ingiz haqida tashvishlaringiz bo'lsa, albatta shifokorga murojaat qiling.
          </p>
        </div>
      </div>
    </div>
  </div>
  )
}
