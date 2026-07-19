import { useState } from 'react'
import { CATEGORIES, ARTICLES } from '../data/content'
import type { Article, Category } from '../types'
import { IkatBorder, SuzaniCorner, PomegranateSeeds, SuzaniMedallion } from './UzbekPattern'
import { ArticleDetail } from './ArticleDetail'

export function ExploreTab() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

  if (selectedArticle) {
    return <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />
  }

  const filtered = ARTICLES.filter(a => {
    const matchesCat = selectedCategory ? a.categoryId === selectedCategory : true
    const q = search.toLowerCase()
    const matchesSearch = q
      ? a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some(t => t.includes(q))
      : true
    return matchesCat && matchesSearch
  })

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10 flex flex-col min-h-full">
      <IkatBorder />

      <div className="px-4 pt-4">
        {/* Header */}
        <div className="relative overflow-hidden flex items-center justify-between mb-4 min-h-[72px]">
          <SuzaniMedallion />
          <div className="relative z-10">
            <h2 className="text-xl font-bold text-pomegranate-700">O'zgarishlarni bilish</h2>
            <p className="text-xs text-gray-400">Tanangiz haqida bilim oling</p>
          </div>
          <div className="relative z-10"><SuzaniCorner size={30} /></div>
        </div>

        {/* Search bar */}
        <div className="relative mb-4">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Qidirish..."
            className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl border border-blush-100 text-sm text-gray-700 focus:outline-none focus:border-pomegranate-300 shadow-sm"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">✕</button>
          )}
        </div>

        {/* Category filter chips */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === null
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

        {/* Category overview grid (only when no search & no category filter) */}
        {!search && !selectedCategory && (
          <div className="grid grid-cols-2 gap-3 mb-5">
            {CATEGORIES.map(cat => (
              <CategoryCard
                key={cat.id}
                category={cat}
                count={ARTICLES.filter(a => a.categoryId === cat.id).length}
                onClick={() => setSelectedCategory(cat.id)}
              />
            ))}
          </div>
        )}

        {/* Articles list — shown whenever search or category filter is active */}
        {(search || selectedCategory) && (
          <div className="space-y-3 pb-6">
            {filtered.length === 0 ? (
              <div className="text-center py-10 text-gray-400 text-sm">
                <p className="text-3xl mb-2">🔍</p>
                <p>Hech narsa topilmadi</p>
                <p className="text-xs mt-1">Boshqa kalit so'z bilan qidiring</p>
              </div>
            ) : (
              filtered.map(article => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  category={CATEGORIES.find(c => c.id === article.categoryId)!}
                  onClick={() => setSelectedArticle(article)}
                />
              ))
            )}
          </div>
        )}

        {/* Hint when no filter — encourage tapping a category */}
        {!search && !selectedCategory && (
          <p className="text-center text-xs text-gray-400 pb-6">
            Maqolani ko'rish uchun yuqoridagi bo'limlardan birini tanlang 👆
          </p>
        )}
      </div>
    </div>
  </div>
  )
}

function CategoryCard({ category, count, onClick }: { category: Category; count: number; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden rounded-2xl p-4 text-left shadow-sm transition-all active:scale-95 border border-white"
      style={{ backgroundColor: category.bgColor }}
    >
      <div className="text-2xl mb-2">{category.emoji}</div>
      <p className="text-sm font-bold leading-tight" style={{ color: category.color }}>{category.title}</p>
      <p className="text-[11px] text-gray-500 mt-0.5">{count} maqola</p>
    </button>
  )
}

function ArticleCard({ article, category, onClick }: { article: Article; category: Category; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm border border-blush-100 text-left transition-all active:scale-95"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: category.bgColor }}>
          {article.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: category.bgColor, color: category.color }}>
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
