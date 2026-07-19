/** Traditional Uzbek decorative SVG elements — intensified round 2 */

export function IkatBorder({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 32"
      className="w-full flex-shrink-0"
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <pattern id="ikat" x="0" y="0" width="40" height="32" patternUnits="userSpaceOnUse">
          {/* Outer diamond */}
          <polygon points="20,3 36,16 20,29 4,16" fill="none" stroke="#D4A017" strokeWidth="1.4" opacity="0.65" />
          {/* Inner diamond fill */}
          <polygon points="20,8 32,16 20,24 8,16" fill="#D4A017" opacity="0.28" />
          {/* Center dot */}
          <circle cx="20" cy="16" r="2.5" fill="#D4A017" opacity="0.7" />
          {/* Corner accent dots */}
          <circle cx="0"  cy="16" r="2" fill="#C41E3A" opacity="0.55" />
          <circle cx="40" cy="16" r="2" fill="#C41E3A" opacity="0.55" />
          {/* Top/bottom small dots */}
          <circle cx="20" cy="3"  r="1.5" fill="#C41E3A" opacity="0.4" />
          <circle cx="20" cy="29" r="1.5" fill="#C41E3A" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="400" height="32" fill="url(#ikat)" />
    </svg>
  )
}

export function SuzaniCorner({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="#D4A017" strokeWidth="1.2" opacity="0.75" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#C41E3A" strokeWidth="0.9" opacity="0.55" />
      {/* 8 petals */}
      {[0,45,90,135,180,225,270,315].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x = 20 + 14 * Math.cos(rad)
        const y = 20 + 14 * Math.sin(rad)
        return (
          <ellipse
            key={angle}
            cx={x} cy={y}
            rx="3.5" ry="5.5"
            transform={`rotate(${angle} ${x} ${y})`}
            fill="#D4A017"
            opacity="0.52"
          />
        )
      })}
      {/* 4 small accent dots */}
      {[22.5, 112.5, 202.5, 292.5].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x = 20 + 14 * Math.cos(rad)
        const y = 20 + 14 * Math.sin(rad)
        return <circle key={angle} cx={x} cy={y} r="2" fill="#C41E3A" opacity="0.45" />
      })}
      <circle cx="20" cy="20" r="3.5" fill="#C41E3A" opacity="0.6" />
    </svg>
  )
}

export function PomegranateDecoIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 70" aria-hidden="true">
      <ellipse cx="30" cy="42" rx="26" ry="24" fill="#C41E3A" />
      <ellipse cx="22" cy="30" rx="8" ry="6" fill="#E8364E" opacity="0.4" />
      <circle cx="22" cy="40" r="4"   fill="#8B0000" opacity="0.6" />
      <circle cx="32" cy="38" r="3.5" fill="#8B0000" opacity="0.6" />
      <circle cx="27" cy="48" r="3.5" fill="#8B0000" opacity="0.6" />
      <circle cx="37" cy="46" r="3"   fill="#8B0000" opacity="0.6" />
      <circle cx="18" cy="50" r="3"   fill="#8B0000" opacity="0.6" />
      <path d="M30 18 L26 10 L24 16 L20 8 L22 18 L18 14 L20 22 L30 18 L40 22 L42 14 L38 18 L40 8 L36 16 L34 10 Z" fill="#8B0000" />
      <rect x="28" y="10" width="4" height="6" rx="2" fill="#5C3317" />
      <ellipse cx="34" cy="12" rx="5" ry="2.5" transform="rotate(-30 34 12)" fill="#2E7D32" opacity="0.8" />
    </svg>
  )
}

export function WatermarkSuzani() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.09 }}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" fill="none" stroke="#C41E3A" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="#D4A017" strokeWidth="2" />
      <circle cx="100" cy="100" r="50" fill="none" stroke="#C41E3A" strokeWidth="1.5" />
      {[0,30,60,90,120,150,180,210,240,270,300,330].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x1 = 100 + 50 * Math.cos(rad)
        const y1 = 100 + 50 * Math.sin(rad)
        const x2 = 100 + 90 * Math.cos(rad)
        const y2 = 100 + 90 * Math.sin(rad)
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4A017" strokeWidth="1.2" />
      })}
      {/* Main 8 petal dots */}
      {[0,45,90,135,180,225,270,315].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x = 100 + 70 * Math.cos(rad)
        const y = 100 + 70 * Math.sin(rad)
        return <circle key={angle} cx={x} cy={y} r="7" fill="#C41E3A" />
      })}
      {/* 4 extra accent dots */}
      {[22.5, 112.5, 202.5, 292.5].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x = 100 + 70 * Math.cos(rad)
        const y = 100 + 70 * Math.sin(rad)
        return <circle key={angle} cx={x} cy={y} r="4" fill="#D4A017" />
      })}
      <circle cx="100" cy="100" r="14" fill="#D4A017" />
      <circle cx="100" cy="100" r="7"  fill="#C41E3A" />
    </svg>
  )
}

export function SuzaniMedallion() {
  const pt = (angleDeg: number, r: number): [number, number] => {
    const rad = (angleDeg - 90) * Math.PI / 180
    return [100 + r * Math.cos(rad), 100 + r * Math.sin(rad)]
  }
  const petal = (angle: number, inner: number, outer: number, hw = 16): string => {
    const [bx, by] = pt(angle, inner)
    const [tx, ty] = pt(angle, outer)
    const mid = inner + (outer - inner) * 0.55
    const [lx, ly] = pt(angle - hw, mid)
    const [rx, ry] = pt(angle + hw, mid)
    return `M ${bx.toFixed(1)} ${by.toFixed(1)} Q ${lx.toFixed(1)} ${ly.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q ${rx.toFixed(1)} ${ry.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} Z`
  }
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" style={{ opacity: 0.09 }} aria-hidden="true">
      {/* Outer ring */}
      <circle cx="100" cy="100" r="90" fill="none" stroke="#C41E3A" strokeWidth="1.2" />
      {/* 16 outer pointed petals */}
      {Array.from({length:16},(_,i)=>i*22.5).map(a=>(
        <path key={a} d={petal(a,83,95,7)} fill="#C41E3A" />
      ))}
      {/* Second ring */}
      <circle cx="100" cy="100" r="72" fill="none" stroke="#D4A017" strokeWidth="1.5" />
      {/* 8 diamonds at cardinal + diagonal */}
      {[0,45,90,135,180,225,270,315].map(a=>{
        const [cx,cy]=pt(a,72)
        return <rect key={a} x={cx-5} y={cy-5} width="10" height="10" fill="#D4A017" transform={`rotate(45,${cx.toFixed(1)},${cy.toFixed(1)})`} />
      })}
      {/* 8 smaller accents between diamonds */}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(a=>{
        const [cx,cy]=pt(a,72)
        return <rect key={a} x={cx-3} y={cy-3} width="6" height="6" fill="#C41E3A" transform={`rotate(45,${cx.toFixed(1)},${cy.toFixed(1)})`} />
      })}
      {/* Spokes between rings */}
      {Array.from({length:16},(_,i)=>i*22.5).map(a=>{
        const [x1,y1]=pt(a,54); const [x2,y2]=pt(a,70)
        return <line key={a} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#D4A017" strokeWidth="0.8" />
      })}
      {/* Third ring */}
      <circle cx="100" cy="100" r="54" fill="none" stroke="#C41E3A" strokeWidth="1.2" />
      {/* 8 mauve petals on inner ring */}
      {[0,45,90,135,180,225,270,315].map(a=>(
        <path key={a} d={petal(a,43,57,13)} fill="#A0649A" />
      ))}
      {/* 8 small red accent petals between */}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(a=>(
        <path key={a} d={petal(a,45,55,9)} fill="#C41E3A" />
      ))}
      {/* Center rosette — 8 main petals */}
      {[0,45,90,135,180,225,270,315].map(a=>(
        <path key={a} d={petal(a,18,36,18)} fill="#C41E3A" />
      ))}
      {/* Center rosette — 8 gold secondary petals */}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map(a=>(
        <path key={a} d={petal(a,20,30,12)} fill="#D4A017" />
      ))}
      {/* Center jewel */}
      <circle cx="100" cy="100" r="16" fill="#D4A017" />
      <circle cx="100" cy="100" r="10" fill="#C41E3A" />
      <circle cx="100" cy="100" r="5"  fill="#D4A017" />
      <circle cx="100" cy="100" r="2.5" fill="#C41E3A" />
    </svg>
  )
}

export function GoldDivider() {
  return (
    <div className="flex items-center gap-2 my-2" aria-hidden="true">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
      <SuzaniCorner size={16} />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
    </div>
  )
}

/** Scattered pomegranate seeds — fixed positions, ultra-subtle background layer */
export function PomegranateSeeds({ className = '' }: { className?: string }) {
  // Fixed pseudo-random seed positions across a 390×780 viewport
  const seeds = [
    { x: 18,  y: 55,  r: 7,  a: 15  },
    { x: 340, y: 90,  r: 5,  a: -20 },
    { x: 75,  y: 180, r: 8,  a: 35  },
    { x: 310, y: 230, r: 6,  a: -40 },
    { x: 40,  y: 320, r: 7,  a: 10  },
    { x: 360, y: 370, r: 5,  a: 50  },
    { x: 130, y: 430, r: 9,  a: -15 },
    { x: 270, y: 480, r: 6,  a: 25  },
    { x: 55,  y: 560, r: 5,  a: -35 },
    { x: 330, y: 580, r: 8,  a: 45  },
    { x: 190, y: 640, r: 6,  a: 5   },
    { x: 90,  y: 710, r: 7,  a: -25 },
    { x: 295, y: 740, r: 5,  a: 30  },
    { x: 155, y: 130, r: 6,  a: -10 },
    { x: 210, cy: 300, r: 5, a: 20  } as { x: number; y?: number; cy?: number; r: number; a: number },
  ]
  return (
    <svg
      viewBox="0 0 390 780"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity: 1 }}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {seeds.map((s, i) => {
        const y = s.y ?? s.cy ?? 0
        // Pomegranate seed shape: a small teardrop ellipse
        return (
          <g key={i} transform={`translate(${s.x}, ${y}) rotate(${s.a})`}>
            {/* Seed body */}
            <ellipse cx="0" cy="0" rx={s.r * 0.7} ry={s.r} fill="#C41E3A" opacity="0.055" />
            {/* Seed highlight */}
            <ellipse cx={-s.r * 0.15} cy={-s.r * 0.3} rx={s.r * 0.25} ry={s.r * 0.3} fill="#FF8FA3" opacity="0.04" />
          </g>
        )
      })}
      {/* A few scattered gold dots as accent */}
      {[{x:200,y:150},{x:80,y:400},{x:320,y:500},{x:160,y:650}].map((p,i) => (
        <circle key={`g${i}`} cx={p.x} cy={p.y} r="3.5" fill="#D4A017" opacity="0.05" />
      ))}
    </svg>
  )
}
