import { useState } from 'react'
import { LEARNING_ARTICLES } from '../data/learningArticles'
import { ARTICLES, CATEGORIES } from '../data/content'
import type { LearningArticle, Article, Category } from '../types'
import { IkatBorder, PomegranateSeeds, GoldDivider, SuzaniMedallion, SuzaniCorner } from './UzbekPattern'
import { ArticleDetail } from './ArticleDetail'

interface Props {
  onBack: () => void
}

// ─── Learning article reader (simple, no tags/sources) ────────────────────────

function LearningArticleReader({
  article,
  onBack,
}: {
  article: LearningArticle
  onBack: () => void
}) {
  const isDoctor = article.category_id === 'qachon_shifokorga'
  const headerBg = isDoctor ? '#FFF3CD' : '#FFF0F2'
  const headerColor = isDoctor ? '#9A6A00' : '#C41E3A'

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
        <IkatBorder />
        <div className="px-4 pt-4 pb-6" style={{ backgroundColor: headerBg }}>
          <button
            onClick={onBack}
            className="text-sm font-medium flex items-center gap-1 mb-4"
            style={{ color: headerColor }}
          >
            ← Orqaga
          </button>
          <span
            className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white inline-block mb-2"
            style={{ color: headerColor }}
          >
            {article.category_title}
            {article.always_free && ' · Bepul'}
          </span>
          <h1 className="text-xl font-bold leading-snug" style={{ color: headerColor }}>
            {article.title}
          </h1>
        </div>

        <div className="flex-1 px-4 py-5 overflow-y-auto" style={{ paddingBottom: '80px' }}>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-blush-100">
            {renderLearningContent(article.content)}
          </div>
          <div className="mt-5 bg-gold-500/10 border border-gold-500/30 rounded-2xl p-4">
            <p className="text-xs text-gold-700 leading-relaxed">
              ⚠️ Bu ma'lumot umumiy ta'limiy maqsadda berilgan. Aniq tibbiy maslahat
              uchun albatta shifokorga murojaat qiling.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function renderLearningContent(text: string) {
  return text.split('\n\n').map((block, idx) => {
    const trimmed = block.trim()
    if (!trimmed) return null
    if (trimmed.endsWith(':')) {
      return (
        <p key={idx} className="font-bold text-pomegranate-700 text-sm mt-5 mb-1">
          {trimmed}
        </p>
      )
    }
    return (
      <p key={idx} className="text-sm text-gray-700 leading-relaxed mb-3">
        {trimmed}
      </p>
    )
  })
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export function MaqolalarLearningScreen({ onBack }: Props) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [selectedLearningArticle, setSelectedLearningArticle] = useState<LearningArticle | null>(null)

  // ── Article readers ────────────────────────────────────────────────────────
  if (selectedArticle) {
    return <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />
  }
  if (selectedLearningArticle) {
    return (
      <LearningArticleReader
        article={selectedLearningArticle}
        onBack={() => setSelectedLearningArticle(null)}
      />
    )
  }

  // ── Derived data ───────────────────────────────────────────────────────────
  const doctorArticles = LEARNING_ARTICLES.filter(a => a.category_id === 'qachon_shifokorga')
  const otherLearningArticles = LEARNING_ARTICLES.filter(a => a.category_id !== 'qachon_shifokorga')

  const q = search.toLowerCase()
  const filteredArticles = ARTICLES.filter(a => {
    const matchesCat = selectedCategory ? a.categoryId === selectedCategory : true
    const matchesSearch = q
      ? a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some(t => t.includes(q))
      : true
    return matchesCat && matchesSearch
  })

  // Search also hits learning articles
  const filteredLearning = q
    ? LEARNING_ARTICLES.filter(
        a =>
          a.title.toLowerCase().includes(q) ||
          a.category_title.toLowerCase().includes(q),
      )
    : []

  const isFiltering = !!search || !!selectedCategory

  // ── List view ──────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
        <IkatBorder />

        {/* Header */}
        <div className="relative overflow-hidden px-4 pt-4 pb-4">
          <SuzaniMedallion />
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <button
                onClick={onBack}
                className="text-pomegranate-500 text-sm font-medium flex items-center gap-1 mb-2"
              >
                ← Orqaga
              </button>
              <h1 className="text-xl font-bold text-pomegranate-700">Maqolalar</h1>
              <p className="text-xs text-gray-400 mt-0.5">
                {ARTICLES.length + LEARNING_ARTICLES.length} ta maqola · Barchasi bepul
              </p>
            </div>
            <SuzaniCorner size={32} />
          </div>
        </div>

        <GoldDivider />

        {/* ── Pinned doctor article (always visible) ──────────────────────── */}
        {!isFiltering && (
          <div className="px-4 mt-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base">🚨</span>
              <p className="text-xs font-bold text-gray-600 uppercase tracking-wide flex-1">
                Qachon shifokorga?
              </p>
              <span className="text-[10px] bg-pomegranate-100 text-pomegranate-600 px-2 py-0.5 rounded-full font-semibold">
                Muhim
              </span>
            </div>
            {doctorArticles.map(a => (
              <LearningArticleCard
                key={a.id}
                article={a}
                accent="#9A6A00"
                accentBg="#FFF3CD"
                icon="🚨"
                onClick={() => setSelectedLearningArticle(a)}
              />
            ))}
          </div>
        )}

        {/* ── Search ──────────────────────────────────────────────────────── */}
        <div className="px-4 mt-3 relative">
          <span className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Maqola qidirish..."
            className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-blush-100 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300 shadow-sm"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-7 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Category chips ───────────────────────────────────────────────── */}
        <div className="flex gap-2 mt-3 px-4 pb-1 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === null && !search
                ? 'bg-pomegranate-500 text-white shadow-pomegranate'
                : 'bg-white text-gray-500 border border-gray-200'
            }`}
          >
            Hammasi
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className={`flex-shrink-0 px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'text-white shadow-sm'
                  : 'bg-white text-gray-500 border border-gray-200'
              }`}
              style={selectedCategory === cat.id ? { backgroundColor: cat.color } : {}}
            >
              {cat.emoji} {cat.title}
            </button>
          ))}
        </div>

        {/* ── Content area ─────────────────────────────────────────────────── */}
        <div className="flex-1 px-4 mt-3 pb-6 overflow-y-auto space-y-4">

          {/* ── Filtered / search results ──────────────────────────────────── */}
          {isFiltering ? (
            <>
              {/* Learning article hits */}
              {filteredLearning.length > 0 && (
                <section>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                    O'quv maqolalar
                  </p>
                  <div className="space-y-2">
                    {filteredLearning.map(a => (
                      <LearningArticleCard
                        key={a.id}
                        article={a}
                        accent={a.category_id === 'qachon_shifokorga' ? '#9A6A00' : '#C41E3A'}
                        accentBg={a.category_id === 'qachon_shifokorga' ? '#FFF3CD' : '#FFF0F2'}
                        icon={a.category_id === 'qachon_shifokorga' ? '🚨' : '📖'}
                        onClick={() => setSelectedLearningArticle(a)}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Existing article hits */}
              {filteredArticles.length > 0 ? (
                <section>
                  {filteredLearning.length > 0 && (
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                      Sog'liq maqolalar
                    </p>
                  )}
                  <div className="space-y-2">
                    {filteredArticles.map(article => {
                      const cat = CATEGORIES.find(c => c.id === article.categoryId)!
                      return (
                        <ExistingArticleCard
                          key={article.id}
                          article={article}
                          category={cat}
                          onClick={() => setSelectedArticle(article)}
                        />
                      )
                    })}
                  </div>
                </section>
              ) : filteredLearning.length === 0 ? (
                <div className="text-center py-10 text-gray-400 text-sm">
                  <p className="text-3xl mb-2">🔍</p>
                  <p>Hech narsa topilmadi</p>
                  <p className="text-xs mt-1">Boshqa kalit so'z bilan qidiring</p>
                </div>
              ) : null}
            </>
          ) : (
            <>
              {/* ── Category overview grid ────────────────────────────────── */}
              <section>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                  Sog'liq maqolalar
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.map(cat => (
                    <CategoryCard
                      key={cat.id}
                      category={cat}
                      count={ARTICLES.filter(a => a.categoryId === cat.id).length}
                      onClick={() => setSelectedCategory(cat.id)}
                    />
                  ))}
                </div>
              </section>

              {/* ── Learning articles (nutrition etc.) ───────────────────── */}
              {otherLearningArticles.length > 0 && (
                <section>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                    Ovqatlanish va gormonlar
                  </p>
                  <div className="space-y-2">
                    {otherLearningArticles.map(a => (
                      <LearningArticleCard
                        key={a.id}
                        article={a}
                        accent="#C41E3A"
                        accentBg="#FFF0F2"
                        icon="📖"
                        onClick={() => setSelectedLearningArticle(a)}
                      />
                    ))}
                  </div>
                </section>
              )}

              <p className="text-center text-xs text-gray-400 pb-2">
                Maqolalarni ko'rish uchun yuqoridagi bo'limlardan birini tanlang 👆
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CategoryCard({
  category,
  count,
  onClick,
}: {
  category: Category
  count: number
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden rounded-2xl p-4 text-left shadow-sm transition-all active:scale-95 border border-white"
      style={{ backgroundColor: category.bgColor }}
    >
      <div className="text-2xl mb-2">{category.emoji}</div>
      <p className="text-sm font-bold leading-tight" style={{ color: category.color }}>
        {category.title}
      </p>
      <p className="text-[11px] text-gray-500 mt-0.5">{count} maqola</p>
    </button>
  )
}

function ExistingArticleCard({
  article,
  category,
  onClick,
}: {
  article: Article
  category: Category
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm border border-blush-100 text-left transition-all active:scale-95"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: category.bgColor }}
        >
          {article.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: category.bgColor, color: category.color }}
            >
              {category.emoji} {category.title}
            </span>
            <span className="text-[10px] text-gray-400">{article.readTime} daq</span>
          </div>
          <p className="font-semibold text-sm text-gray-800 mb-1">{article.title}</p>
          <p className="text-xs text-gray-500 line-clamp-2">{article.summary}</p>
        </div>
        <span className="text-gray-300 text-lg flex-shrink-0">›</span>
      </div>
    </button>
  )
}

function LearningArticleCard({
  article,
  accent,
  accentBg,
  icon,
  onClick,
}: {
  article: LearningArticle
  accent: string
  accentBg: string
  icon: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm border border-blush-100 text-left transition-all active:scale-95 flex items-center gap-3"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
        style={{ backgroundColor: accentBg }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 leading-tight">{article.title}</p>
        <p className="text-xs mt-0.5" style={{ color: accent }}>
          {article.category_title}
          {article.always_free && ' · Bepul'}
        </p>
      </div>
      <span className="text-gray-300 text-lg flex-shrink-0">›</span>
    </button>
  )
}
