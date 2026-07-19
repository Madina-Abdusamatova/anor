# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server at http://localhost:5173
npm run build      # tsc type-check then build to dist/
npm run preview    # Serve the compiled dist/ locally (needed when Tailwind config changes — see below)
```

No tests, no lint script. The only quality gate is `tsc` via `npm run build`. Always run it after changes.

**Important — Tailwind config changes:** The Vite dev server caches compiled CSS and will not hot-reload when `tailwind.config.js` changes. After any colour/theme change you must run `npm run build` then switch `.claude/launch.json` to `preview` mode (or kill the dev server and restart) to see the result.

## Architecture

**No backend, no router.** All user data is in `localStorage` under three keys:
- `anor_settings` — serialised `CycleSettings` (`name`, `age?`, `lastPeriodDate`, `cycleLength`, `periodLength`, `avatar`, `pin`, `periodHistory`)
- `anor_logs` — serialised `DayLog[]` (one entry per day: flow, mood, symptoms, notes)
- `anor_learning` — serialised `LearningProgress` (seeds, streak, level, completedLessons, earnedBadges, daily limit counters, isPremium stub)

**`useCycle` (`src/hooks/useCycle.ts`)** is the source of truth for cycle data. It merges stored JSON with `DEFAULT_SETTINGS` on mount (so new optional fields don't break existing users), writes both keys in `useEffect` on every state change, and exposes `updateSettings`, `saveLog`, `addPeriodStart`, `completeOnboarding`, plus derived `todayLog` / `todayISO`. Components never touch `localStorage` directly.

**`useLearning` (`src/hooks/useLearning.ts`)** mirrors the same pattern for the Bilim section. Exports `completeLesson`, `earnBadge`, `isLessonComplete`, `setPremium`, `canDoLesson` (false when free user hits 3 completions/day), and `getLevel(seeds)` / `seedsToNextLevel(seeds)` as standalone helpers. `isPremium` is a local boolean stub — wire `setPremium(true)` to a real paywall when ready.

**App flow in `App.tsx`:**
1. `settings.name` empty → `<Onboarding>` (4 steps: Welcome → Name+Age → Cycle → T&C)
2. `settings.pin` set and `sessionUnlocked === false` → `<PinGate>` (inline in `App.tsx`)
3. Otherwise → `<Navigation>` + one tab at a time via `activeTab` state (no router)

Full-screen overlays (`showPrivacy`, `previewArticle`) are also controlled by state in `App.tsx` and render instead of the tab layout.

**Tabs** (`Tab` type in `src/types.ts`): `home` | `calendar` | `bilim` | `symptoms` | `savol` | `profile`

**Cycle math** lives entirely in `src/utils/cycle.ts`. Key points:
- Ovulation day = `Math.round(cycleLength / 2)`
- `phaseColor()` / `phaseLightColor()` return hex strings — used as **inline styles**, not Tailwind classes, because they drive dynamic SVG fills on the pomegranate wheel
- `addPeriodStart` in `useCycle` auto-recalculates `cycleLength` (avg gap) and `periodLength` (flow-logged days) from real history

**Pomegranate cycle wheel** (`HomeTab.tsx → PomegranateWheel`): hand-drawn SVG. Arc segments built with `arcPath()` via polar-to-cartesian maths. Today's segment extends to `R+12` with drop-shadow; past = `phaseColor` at 0.82 opacity; future = `phaseLightColor` at 0.7. The calyx crown at the top is 5 bezier-curve sepals rendered with SVG rotation transforms.

**Anonymous Q&A tab** (`src/components/SavolTab.tsx`): posts question text to a Cloudflare Worker proxy (`VITE_WORKER_URL` in `.env`). The worker holds the Telegram bot token as a secret server-side — the token is never in the app bundle. Rate-limited to 2 questions per 24 h via `localStorage` key `anor_savol_rate`. Shows a graceful notice and disables send if `VITE_WORKER_URL` is missing. Worker source is in `cloudflare-worker/worker.js`; deploy with `npx wrangler deploy` from that folder.

**Privacy Policy** lives at `src/pages/PrivacyPolicy.tsx` (named export `PrivacyPolicy`). It receives an `onBack` callback — there is **no React Router** in this project. It is triggered from `ProfileTab` via the `onPrivacyPolicy` prop wired in `App.tsx`.

**Static content** is fully Uzbek (Latin script):
- `src/data/content.ts` — 28 `Article` objects in 6 `Category` groups (accessible via Bilim → Maqolalar)
- `src/data/learningUnits.ts` — `LEARNING_UNITS: LearningUnit[]` — 6 units × (6 lessons + 1 unit review), each lesson has `content` (paragraphs) and `quiz` (3 question types)
- `src/data/learningArticles.ts` — `LEARNING_ARTICLES: LearningArticle[]` — 4 reference articles; the `qachon_shifokorga` category article has `always_free: true` and is always pinned at the top of the articles screen
- `src/data/phaseTips.ts` — `PHASE_TIPS: Record<Phase, PhaseTip>` (activities, foods, avoid)
- `src/data/symptomsData.ts` — `SYMPTOMS`, `MOODS`, `FLOW_LEVELS` option lists

**SVG decoration** (`src/components/UzbekPattern.tsx`): `IkatBorder`, `SuzaniCorner`, `WatermarkSuzani`, `PomegranateDecoIcon`, `PomegranateSeeds`, `GoldDivider`, `SuzaniMedallion` — purely presentational, used across all tabs.

## Bilim tab internal routing

`BilimTab.tsx` owns a local `Screen` union state and acts as its own mini-router — no React Router involved:

```
Screen = { type: 'hub' }
       | { type: 'darslar' }
       | { type: 'lesson'; lesson; unitId; isReview }
       | { type: 'maqolalar' }
```

- **Hub** (`BilimTab.tsx`) — entry screen with Maqolalar + Darslar cards, stats row, badge shelf
- **DarslarScreen** — collapsible unit map; all units unlocked; unit review locked until all lessons in that unit are done; daily limit banner shown when `canDoLesson === false`
- **LessonScreen** — three sequential phases: `content` → `quiz` → `complete`. Quiz handles `multiple_choice`, `true_false`, and `ordering` question types. Calls `onComplete(seedsReward)` which triggers `completeLesson` + optional `earnBadge` back in BilimTab
- **MaqolalarLearningScreen** — unified article browser: `qachon_shifokorga` pinned at top, search + category chips filtering the 28 existing articles, `LEARNING_ARTICLES` (non-doctor) shown below the category grid. Opens existing articles via `ArticleDetail`; opens learning articles via an inline reader in the same file

**Quiz question types** (`QuizQuestion` in `src/types.ts`):
- `multiple_choice` / `true_false` — tap to answer, immediate green/red feedback, `correct_answer` field
- `ordering` — tap options in sequence to build an order, check against `correct_order: number[]` (indices into `options`)

**Gamification** (all local, no backend):
- `seeds` — awarded per lesson/review (`seeds_reward` field); `level` derived from `LEVEL_THRESHOLDS` in `useLearning.ts`
- `streak` — increments when activity date is consecutive to `lastActivityDate`; resets to 1 on a missed day; unchanged for same-day completions
- Free users: 3 lesson completions per calendar day (`lessonsCompletedToday` + `lastLessonDate`, reset on date change). Articles are never gated.

## Design conventions

- **All UI text is Uzbek** (Latin script). Phase names: Hayz / Follikulyar / Ovulyatsiya / Lyuteal.
- **Colour palette** in `tailwind.config.js`: `pomegranate-*`, `gold-*`, `blush-*`, `mauve-*`. Current background (`blush-50`) is `#fefbd3`. Phase colours are always inline styles via `phaseColor()` / `phaseLightColor()`, never Tailwind classes.
- **Mobile-first**, `max-w-sm` centred. Fixed bottom nav is 72 px — tab content needs `paddingBottom: '72px'`.
- **Every tab/page background** must use this wrapper pattern:
  ```tsx
  <div className="flex flex-col min-h-full bg-blush-50 relative overflow-hidden">
    <PomegranateSeeds className="z-0" />
    <div className="relative z-10 flex flex-col min-h-full">
      {/* content */}
    </div>
  </div>
  ```
- **Resetting state for testing:** `localStorage.clear()` in the browser console, then reload. `onboardingDone` is true only when `settings.name` is non-empty. Bilim progress is in `anor_learning`.

**Navigation icons** (`src/components/Navigation.tsx`): each `NavItem.icon` is `(active: boolean) => JSX.Element` — inline SVG, not emoji. Active color `#c0392b`, inactive `#c8a8b0`. Icons: house-with-heart (home), calendar-with-heart, book-with-sprout (bilim), feather-quill (symptoms), speech-bubble-heart (savol), woman-with-hair (profile).

## Android build

The project uses Capacitor. After any code change, the deploy flow is:
```bash
npm run build          # compile to dist/
npx cap sync android   # copy dist/ into android/app/src/main/assets/
cd android && ./gradlew assembleRelease   # APK → android/app/release/app-release.apk
cd android && ./gradlew bundleRelease     # AAB → android/app/build/outputs/bundle/release/app-release.aab
```

**Java version:** `android/gradle.properties` pins `org.gradle.java.home` to the Android Studio bundled JDK (`/Applications/Android Studio.app/Contents/jbr/Contents/Home`). Do not remove this — the system JDK (Java 26) is incompatible with the Android build tools.

App icon sizes are pre-generated in all `android/app/src/main/res/mipmap-*` folders. To regenerate from a source image use `node make-icon.mjs` (requires `sharp`; delete the script after use).
