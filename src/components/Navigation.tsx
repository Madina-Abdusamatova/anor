import type { Tab } from '../types'

interface NavItem {
  id: Tab
  label: string
  icon: (active: boolean) => JSX.Element
}

const a = '#c0392b'   // active icon color
const i = '#c8a8b0'   // inactive icon color

const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Bosh',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 10.5L12 4l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V10.5z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.4" strokeLinejoin="round"/>
        <rect x="9.5" y="15" width="5" height="6" rx="2.5"
          fill={active ? a : i} opacity="0.9"/>
        <path d="M12 10 C12 10 10.2 8.5 10.2 7.4 C10.2 6.7 10.8 6.3 11.4 6.5 C11.7 6.6 12 6.9 12 6.9 C12 6.9 12.3 6.6 12.6 6.5 C13.2 6.3 13.8 6.7 13.8 7.4 C13.8 8.5 12 10 12 10Z"
          fill={active ? a : i}/>
      </svg>
    ),
  },
  {
    id: 'calendar',
    label: 'Kalendar',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="3"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.4"/>
        <path d="M3 10h18" stroke={active ? a : i} strokeWidth="1.3"/>
        <path d="M8 3v4M16 3v4" stroke={active ? a : i} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 18 C12 18 9.5 16 9.5 14.5 C9.5 13.6 10.2 13.1 10.9 13.3 C11.3 13.4 12 13.8 12 13.8 C12 13.8 12.7 13.4 13.1 13.3 C13.8 13.1 14.5 13.6 14.5 14.5 C14.5 16 12 18 12 18Z"
          fill={active ? a : i}/>
      </svg>
    ),
  },
  // ─── Bilim occupies the former Kashfiyot slot ─────────────────────────────
  {
    id: 'bilim',
    label: 'Bilim',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        {/* Open book */}
        <path d="M12 7 C12 7 8.5 6 5 7.5V18.5 C8.5 17 12 18 12 18V7Z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M12 7 C12 7 15.5 6 19 7.5V18.5 C15.5 17 12 18 12 18V7Z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M12 7v11" stroke={active ? a : i} strokeWidth="1.1"/>
        {/* Text lines on left page */}
        <path d="M7 10h3.5M7 12.5h3.5M7 15h2.5" stroke={active ? a : i} strokeWidth="0.9" strokeLinecap="round" opacity="0.65"/>
        {/* Sprout / flower growing from book spine */}
        <path d="M12 4.5 C12 4.5 12 3 13.5 2.5 C13.5 2.5 13.5 4.5 12 4.5Z"
          fill={active ? a : i} opacity="0.9"/>
        <path d="M12 4.5 C12 4.5 12 3 10.5 2.5 C10.5 2.5 10.5 4.5 12 4.5Z"
          fill={active ? a : i} opacity="0.7"/>
        <circle cx="12" cy="2" r="1.3" fill={active ? a : i}/>
      </svg>
    ),
  },
  {
    id: 'symptoms',
    label: 'Yozib ol',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M20 3 C20 3 13 5 10 10 C8.5 12.5 8 15.5 8 17.5 L10 17.5 C10 15 11 12.5 13 10.5 C15.5 8 18.5 7 20 3Z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M20 3 L8 17.5" stroke={active ? a : i} strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M17 6.5 L13 11M15 8.5 L11 13M13 10.5 L10 14" stroke={active ? a : i} strokeWidth="0.9" strokeLinecap="round" opacity="0.6"/>
        <path d="M8 17.5 L6 21 L10 19.5Z" fill={active ? a : i} stroke={active ? a : i} strokeWidth="0.8" strokeLinejoin="round"/>
        <path d="M5 21.5 Q8.5 20.5 12 21.5" stroke={active ? a : i} strokeWidth="1.1" strokeLinecap="round" fill="none"/>
        <path d="M14 14.5 C14 14.5 13 13.5 13 12.9 C13 12.5 13.4 12.3 13.7 12.4 C13.9 12.45 14 12.6 14 12.6 C14 12.6 14.1 12.45 14.3 12.4 C14.6 12.3 15 12.5 15 12.9 C15 13.5 14 14.5 14 14.5Z"
          fill={active ? a : i} opacity="0.8"/>
      </svg>
    ),
  },
  {
    id: 'savol',
    label: 'Savol',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M20 4H4C3 4 2 4.9 2 6V16C2 17.1 3 18 4 18H8L12 22L16 18H20C21 18 22 17.1 22 16V6C22 4.9 21 4 20 4Z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.4" strokeLinejoin="round"/>
        <path d="M12 14.5 C12 14.5 8.5 12 8.5 9.8 C8.5 8.5 9.5 7.7 10.5 8 C11.1 8.2 12 8.9 12 8.9 C12 8.9 12.9 8.2 13.5 8 C14.5 7.7 15.5 8.5 15.5 9.8 C15.5 12 12 14.5 12 14.5Z"
          fill={active ? a : i}/>
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profil',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9.5 7.5 C7 9 6 13 6 18 L8 18 C8 14 9 10.5 10.5 9 Z"
          fill={active ? a : i}/>
        <path d="M14.5 7.5 C17 9 18 13 18 18 L16 18 C16 14 15 10.5 13.5 9 Z"
          fill={active ? a : i}/>
        <circle cx="12" cy="8.5" r="5"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.2"/>
        <path d="M7 7 C7.5 3.5 9.5 2 12 2 C14.5 2 16.5 3.5 17 7 C15.5 5.5 14 5 12 5 C10 5 8.5 5.5 7 7 Z"
          fill={active ? a : i}/>
        <circle cx="10.2" cy="8" r="0.8" fill={active ? a : i}/>
        <circle cx="13.8" cy="8" r="0.8" fill={active ? a : i}/>
        <path d="M10.2 10.5 C11 11.8 13 11.8 13.8 10.5"
          stroke={active ? a : i} strokeWidth="0.9" strokeLinecap="round" fill="none"/>
        <path d="M11 13.5 L11 16 M13 13.5 L13 16"
          stroke={active ? a : i} strokeWidth="1" strokeLinecap="round"/>
        <path d="M5 22 C5 18.5 8 16 12 16 C16 16 19 18.5 19 22 Z"
          fill={active ? '#fce4ec' : '#f5e6e8'} stroke={active ? a : i} strokeWidth="1.1" strokeLinejoin="round"/>
        <circle cx="18.5" cy="6" r="1.5" fill={active ? '#f8bbd0' : '#f0d0d8'} stroke={active ? a : i} strokeWidth="0.7"/>
        <circle cx="18.5" cy="6" r="0.55" fill={active ? a : i}/>
      </svg>
    ),
  },
]

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
}

export function Navigation({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/96 backdrop-blur-sm border-t border-blush-100 safe-area-pb">
      <div className="max-w-sm mx-auto flex">
        {NAV_ITEMS.map(item => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex-1 flex flex-col items-center py-1.5 px-0.5 transition-all"
            >
              <span className="transition-transform duration-200" style={{ transform: isActive ? 'scale(1.1)' : 'scale(0.95)' }}>
                {item.icon(isActive)}
              </span>
              <span className={`text-[9px] mt-0.5 font-semibold tracking-wide transition-colors ${
                isActive ? 'text-pomegranate-600' : 'text-gray-400'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <div className="w-3 h-0.5 bg-pomegranate-400 rounded-full mt-0.5" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
