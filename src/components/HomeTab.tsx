import { useState } from 'react'
import {
  getCurrentDayInCycle, getCurrentPhase, getDaysUntilNextPeriod,
  getNextPeriodDate, phaseLabel, phaseDescription, phaseColor,
  phaseLightColor, formatUzDate, getCycleHealth,
} from '../utils/cycle'
import type { CycleSettings, DayLog, Article, Phase } from '../types'
import { IkatBorder, WatermarkSuzani, SuzaniCorner, PomegranateSeeds } from './UzbekPattern'
import { PHASE_TIPS } from '../data/phaseTips'
import { ARTICLES, CATEGORIES } from '../data/content'

interface Props {
  settings: CycleSettings
  todayLog: DayLog | undefined
  onLogToday: () => void
  onOpenArticle: (article: Article) => void
}

const PHASE_ARTICLE_POOLS: Record<Phase, string[]> = {
  period: [
    'hayz-ogrigi',
    'hayz-nima',
    'hayz-mahsulotlari',
    'hayz-ranglari',
    'notogri-hayz',
    'hayz-gigiyena',
    'sport-hayz',
  ],
  follicular: [
    'sikl-kuzatish',
    'gormonlar-sikl',
    'ovqatlanish',
    'tana-qabul',
    'birinchi-ozgarishlar',
    'uyqu',
    'dostlik',
  ],
  ovulation: [
    'sikl-bosqichlari-hayot',
    'dostlik',
    'tana-qabul',
    'ovqatlanish',
    'gormonlar-sikl',
    'uyqu',
  ],
  luteal: [
    'pms',
    'kayfiyat',
    'uyqu',
    'ovqatlanish',
    'yolgizlik',
    'tana-qabul',
    'dostlik',
    'shifokor',
  ],
}

function SuggestedArticleCard({ phase, cycleDay, onOpen }: { phase: Phase; cycleDay: number; onOpen: (a: Article) => void }) {
  const pool = PHASE_ARTICLE_POOLS[phase]
  const articleId = pool[cycleDay % pool.length]
  const article = ARTICLES.find(a => a.id === articleId)
  if (!article) return null
  const category = CATEGORIES.find(c => c.id === article.categoryId)
  if (!category) return null

  return (
    <div className="mx-5 mb-4">
      <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">📚 Bugun siz uchun maqola</p>
      <button
        onClick={() => onOpen(article)}
        className="w-full bg-white rounded-2xl p-4 shadow-sm border border-blush-100 text-left transition-all active:scale-95 flex items-start gap-3"
      >
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: category.bgColor }}>
          {article.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1 inline-block"
            style={{ backgroundColor: category.bgColor, color: category.color }}>
            {category.emoji} {category.title}
          </span>
          <p className="font-semibold text-sm text-gray-800 leading-snug mb-0.5">{article.title}</p>
          <p className="text-xs text-gray-400">{article.readTime} daqiqa o'qish</p>
        </div>
        <span className="text-gray-300 text-lg flex-shrink-0 mt-1">›</span>
      </button>
    </div>
  )
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(cx: number, cy: number, outerR: number, innerR: number, startAngle: number, endAngle: number): string {
  const o1 = polarToCartesian(cx, cy, outerR, startAngle)
  const o2 = polarToCartesian(cx, cy, outerR, endAngle)
  const i1 = polarToCartesian(cx, cy, innerR, endAngle)
  const i2 = polarToCartesian(cx, cy, innerR, startAngle)
  const large = endAngle - startAngle > 180 ? 1 : 0
  return [
    `M ${o1.x} ${o1.y}`, `A ${outerR} ${outerR} 0 ${large} 1 ${o2.x} ${o2.y}`,
    `L ${i1.x} ${i1.y}`, `A ${innerR} ${innerR} 0 ${large} 0 ${i2.x} ${i2.y}`, 'Z',
  ].join(' ')
}

function PomegranateWheel({ settings }: { settings: CycleSettings }) {
  const { lastPeriodDate, cycleLength, periodLength } = settings
  const cycleDay = getCurrentDayInCycle(lastPeriodDate, cycleLength)
  const phase = getCurrentPhase(cycleDay, periodLength, cycleLength)

  const cx = 150, cy = 158, R = 118, r = 72
  const gap = 1.8

  const segments = Array.from({ length: cycleLength }, (_, i) => {
    const day = i + 1
    const segPhase = getCurrentPhase(day, periodLength, cycleLength)
    const anglePerSeg = 360 / cycleLength
    const startAngle = i * anglePerSeg + gap / 2
    const endAngle = (i + 1) * anglePerSeg - gap / 2
    const isToday = day === cycleDay
    const isPast = day < cycleDay
    const outerR = isToday ? R + 12 : R
    return { day, segPhase, startAngle, endAngle, isToday, isPast, outerR }
  })

  return (
    <svg viewBox="0 0 300 320" className="w-full max-w-[280px] mx-auto" aria-label="Hayz sikli">
      {/* Soft glow */}
      <ellipse cx={cx} cy={cy + 5} rx={R + 18} ry={R + 14} fill={phaseColor(phase)} opacity="0.07" />

      {/* Day arc segments */}
      {segments.map(seg => {
        const color = phaseColor(seg.segPhase)
        let fill = color
        let opacity = 1

        if (seg.isToday) {
          // Today: bright, popping
          fill = color
          opacity = 1
        } else if (seg.isPast) {
          // Past: fully filled
          fill = color
          opacity = 0.82
        } else {
          // Future: washed-out light color
          fill = phaseLightColor(seg.segPhase)
          opacity = 0.7
        }

        return (
          <path
            key={seg.day}
            d={arcPath(cx, cy, seg.outerR, r, seg.startAngle, seg.endAngle)}
            fill={fill}
            opacity={opacity}
            stroke="white"
            strokeWidth={seg.isToday ? 2.5 : 1.5}
            strokeLinejoin="round"
            style={seg.isToday ? { filter: `drop-shadow(0 0 4px ${color})` } : undefined}
          />
        )
      })}

      {/* White inner circle */}
      <circle cx={cx} cy={cy} r={r - 2} fill="white" />
      <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke={phaseLightColor(phase)} strokeWidth="3" />

      {/* Center text */}
      <text x={cx} y={cy - 18} textAnchor="middle" fontSize="46" fontWeight="800" fill={phaseColor(phase)} fontFamily="system-ui">
        {cycleDay}
      </text>
      <text x={cx} y={cy - 2} textAnchor="middle" fontSize="12" fill="#9B3050" fontFamily="system-ui">kun</text>
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize="14" fontWeight="700" fill={phaseColor(phase)} fontFamily="system-ui">
        {phaseLabel(phase)}
      </text>

      {/* Pomegranate crown — realistic calyx */}
      <g>
        {/* Collar ring — layered ellipses for a rounded 3-D look */}
        <ellipse cx="150" cy="43"   rx="24" ry="7.5" fill="#3A0900" opacity="0.45"/>
        <ellipse cx="150" cy="41.5" rx="24" ry="7.5" fill="#5E1200"/>
        <ellipse cx="150" cy="41"   rx="19" ry="5.5" fill="#8C2600"/>
        <ellipse cx="150" cy="40.5" rx="13" ry="3.5" fill="#B03520" opacity="0.9"/>

        {/* 5 Sepals — outer pair first so center renders on top */}
        {([-72, 72, -38, 38, 0] as number[]).map((angle, i) => {
          const isOuter  = Math.abs(angle) > 50
          const isCenter = angle === 0
          const fill    = isOuter ? '#621600' : isCenter ? '#9C3012' : '#7E2000'
          const opacity = isOuter ? 0.78 : isCenter ? 1 : 0.91
          return (
            <g key={i} transform={`rotate(${angle}, 150, 42)`}>
              {/* Sepal body — lanceolate bezier shape */}
              <path
                d="M 146.5 42 C 141.5 29 147.5 15 150 9 C 152.5 15 158.5 29 153.5 42 Z"
                fill={fill}
                stroke="#3C0800"
                strokeWidth="0.6"
                opacity={opacity}
              />
              {/* Midrib — visible on inner and center sepals */}
              {!isOuter && (
                <path
                  d="M 150 41 Q 150 26 150 9"
                  stroke="#C04C28"
                  strokeWidth="0.75"
                  fill="none"
                  opacity="0.38"
                />
              )}
            </g>
          )
        })}

        {/* Collar highlight */}
        <ellipse cx="149" cy="40" rx="8" ry="2" fill="#CC5038" opacity="0.30"/>

        {/* Dried style remnant — the tiny nub at crown center */}
        <path
          d="M 149 31 C 148.5 24 149.2 16 150 10 C 150.8 16 151.5 24 151 31"
          fill="#3A1400"
        />
      </g>
    </svg>
  )
}

function TipsCard({ phase, cycleDay }: { phase: ReturnType<typeof getCurrentPhase>; cycleDay: number }) {
  const [open, setOpen] = useState(false)
  const tip = PHASE_TIPS[phase]

  const activity = tip.activities[cycleDay % tip.activities.length]
  const food = tip.foods[cycleDay % tip.foods.length]
  const avoid = tip.avoid.length > 0 ? tip.avoid[cycleDay % tip.avoid.length] : null

  return (
    <div className="mx-5 mb-4 bg-white rounded-2xl shadow-sm border border-blush-100 overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3"
      >
        <span className="text-sm font-semibold text-gray-700">✨ Bugungi maslahat</span>
        <span className={`text-gray-400 text-sm transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-blush-100 pt-3">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">🏃 Faoliyat</p>
            <div className="text-xs text-gray-700 flex gap-2 items-start">
              <span className="flex-shrink-0 w-1.5 h-1.5 mt-1.5 rounded-full" style={{ backgroundColor: phaseColor(phase) }} />
              {activity}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">🥗 Ovqat tavsiyasi</p>
            <div className="text-xs text-gray-700 flex gap-2 items-start">
              <span className="flex-shrink-0 w-1.5 h-1.5 mt-1.5 rounded-full bg-gold-500" />
              {food}
            </div>
          </div>

          {avoid && (
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2">⚠️ Kamaytiring</p>
              <div className="text-xs text-gray-600 flex gap-2 items-start">
                <span className="flex-shrink-0 w-1.5 h-1.5 mt-1.5 rounded-full bg-gray-400" />
                {avoid}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function CycleHealthCard({ settings }: { settings: CycleSettings }) {
  const health = getCycleHealth(settings.cycleLength, settings.periodLength, settings.periodHistory ?? [])
  if (!health.hasEnoughData) return null

  const isNormal = health.isNormal
  return (
    <div className={`mx-5 mb-4 rounded-2xl p-4 shadow-sm border ${
      isNormal
        ? 'bg-green-50 border-green-200'
        : 'bg-orange-50 border-orange-200'
    }`}>
      <div className="flex items-start gap-3">
        <span className="text-xl">{isNormal ? '✅' : '⚠️'}</span>
        <div className="flex-1">
          <p className={`text-sm font-semibold mb-1 ${isNormal ? 'text-green-700' : 'text-orange-700'}`}>
            {isNormal
              ? `Siklingiz normal ko'rinadi`
              : `Siklingizda o'zgarish bor`}
          </p>
          <p className={`text-xs mb-1 ${isNormal ? 'text-green-600' : 'text-orange-600'}`}>
            {health.trackedCycles} sikl kuzatildi · O'rtacha {settings.cycleLength} kun
          </p>
          {health.cycleLengthWarn && (
            <p className="text-xs text-orange-700 leading-relaxed mt-1">• {health.cycleLengthWarn}</p>
          )}
          {health.periodLengthWarn && (
            <p className="text-xs text-orange-700 leading-relaxed mt-1">• {health.periodLengthWarn}</p>
          )}
          {isNormal && (
            <p className="text-xs text-green-600 leading-relaxed">
              Sikl uzunligi {settings.cycleLength} kun, hayz davri {settings.periodLength} kun — odatdagi me'yor doirasida.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export function HomeTab({ settings, todayLog, onLogToday, onOpenArticle }: Props) {
  const { lastPeriodDate, cycleLength, periodLength, name, avatar } = settings
  const cycleDay = getCurrentDayInCycle(lastPeriodDate, cycleLength)
  const phase = getCurrentPhase(cycleDay, periodLength, cycleLength)
  const daysUntil = getDaysUntilNextPeriod(lastPeriodDate, cycleLength)
  const nextDate = getNextPeriodDate(lastPeriodDate, cycleLength)

  return (
    <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
      <PomegranateSeeds className="z-0" />
      <div className="relative z-10">
        <IkatBorder />

        {/* Header */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-pomegranate-700">
              Salom, {name || 'do\'stim'}! {avatar || '🌸'}
            </h1>
            <p className="text-xs text-pomegranate-400 mt-0.5">
              {formatUzDate(new Date(), true)}
            </p>
          </div>
          <SuzaniCorner size={32} />
        </div>

        {/* Pomegranate wheel */}
        <div className="px-5 pb-2">
          <PomegranateWheel settings={settings} />
        </div>

        {/* Phase description card */}
        <div className="mx-5 mb-4 relative overflow-hidden rounded-2xl p-4 shadow-sm" style={{ backgroundColor: phaseLightColor(phase) }}>
          <WatermarkSuzani />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: phaseColor(phase) }} />
              <span className="font-bold text-sm" style={{ color: phaseColor(phase) }}>{phaseLabel(phase)} davri</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">{phaseDescription(phase)}</p>
          </div>
        </div>

        {/* Info row */}
        <div className="mx-5 grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-blush-100">
            <p className="text-xs text-gray-400 mb-1">Keyingi hayz</p>
            <p className="text-2xl font-bold text-pomegranate-500">{daysUntil}</p>
            <p className="text-xs text-gray-500">kun qoldi</p>
            <p className="text-xs text-pomegranate-400 mt-1">{formatUzDate(nextDate)}</p>
          </div>
          <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-blush-100">
            <p className="text-xs text-gray-400 mb-1">Sikl davri</p>
            <p className="text-2xl font-bold text-pomegranate-500">{cycleDay}/{cycleLength}</p>
            <p className="text-xs text-gray-500">kun</p>
            <div className="w-full bg-blush-100 rounded-full h-1.5 mt-2">
              <div className="h-1.5 rounded-full transition-all"
                style={{ width: `${(cycleDay / cycleLength) * 100}%`, backgroundColor: phaseColor(phase) }} />
            </div>
          </div>
        </div>

        {/* Phase timeline */}
        <div className="mx-5 mb-4 bg-white rounded-2xl p-4 shadow-sm border border-blush-100">
          <p className="text-xs font-semibold text-gray-500 mb-3">Sikl bosqichlari</p>
          <div className="flex gap-1">
            {(['period', 'follicular', 'ovulation', 'luteal'] as const).map(p => {
              const widths = { period: periodLength, follicular: 13 - periodLength, ovulation: 3, luteal: cycleLength - 16 }
              const labels = { period: 'Hayz', follicular: 'Follikulyar', ovulation: 'Ovulyatsiya', luteal: 'Lyuteal' }
              return (
                <div key={p} style={{ flex: Math.max(widths[p], 1) }} className="flex flex-col gap-1">
                  <div className="h-3 rounded-full transition-all"
                    style={{
                      backgroundColor: phaseColor(p),
                      opacity: p === phase ? 1 : 0.35,
                      boxShadow: p === phase ? `0 0 8px ${phaseColor(p)}` : 'none',
                    }} />
                  {p === phase && (
                    <p className="text-[9px] text-center font-medium" style={{ color: phaseColor(p) }}>
                      {labels[p]}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Cycle health insight (shown after ≥2 cycles tracked) */}
        <CycleHealthCard settings={settings} />

        {/* Phase-aware article suggestion */}
        <SuggestedArticleCard phase={phase} cycleDay={cycleDay} onOpen={onOpenArticle} />

        {/* Daily tips */}
        <TipsCard phase={phase} cycleDay={cycleDay} />

        {/* Quick log */}
        <div className="mx-5 mb-6">
          <button
            onClick={onLogToday}
            className={`w-full rounded-2xl py-3.5 font-semibold text-sm shadow-sm transition-all active:scale-95 ${
              todayLog
                ? 'bg-blush-100 text-pomegranate-500 border-2 border-pomegranate-200'
                : 'bg-pomegranate-500 text-white shadow-pomegranate'
            }`}
          >
            {todayLog ? '✓ Bugungi holat yozildi — tahrirlash' : '✏️ Bugungi holatni yozib ol'}
          </button>
        </div>
      </div>
    </div>
  )
}
