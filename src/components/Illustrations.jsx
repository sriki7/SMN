/* Bespoke flat illustrations — one per industry, practice and service.
   Geometric, print-inspired, drawn only from the site palette. No gradients,
   no glow, no stock imagery — so no card ever repeats another. */

const C = {
  ink: '#071B3F',
  navy: '#011E4D',
  navy2: '#0B2D6B',
  steel: '#3F6297',
  steelL: '#8FAFD6',
  paper: '#F4F9FD',
  sand: '#CCE0F2',
  flame: '#E0762B',
  ember: '#A8480B',
  saffron: '#E2A527',
  cream: '#FFFFFF',
}

/* ── geometry helpers ── */
const f = (n) => n.toFixed(1)

function gearPath(cx, cy, ro, ri, n) {
  const step = (Math.PI * 2) / n
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = i * step
    const pts = [
      [ri, a - step * 0.5],
      [ri, a - step * 0.22],
      [ro, a - step * 0.13],
      [ro, a + step * 0.13],
      [ri, a + step * 0.22],
    ]
    pts.forEach(([r, t], j) => {
      d += `${i === 0 && j === 0 ? 'M' : 'L'}${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))} `
    })
  }
  return `${d}Z`
}

/** map pin with its tip at (x, y) */
function pinPath(x, y, r) {
  const cy = y - r * 1.75
  return `M${x} ${y} L${f(x - r * 0.866)} ${f(cy + r * 0.5)} A${r} ${r} 0 1 1 ${f(x + r * 0.866)} ${f(cy + r * 0.5)} Z`
}
const pinHole = (y, r) => y - r * 1.75

/** rectangle with a semicircular top (the arch motif) */
const archPath = (x, top, w, bottom) => `M${x} ${bottom} V${top + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + w / 2} V${bottom} Z`

/** simple person glyph: head + shoulders, standing on `base` */
function Person({ x, base, s, body, head = body }) {
  return (
    <g>
      <circle cx={x} cy={base - s * 1.62} r={s * 0.42} fill={head} />
      <path d={`M${f(x - s * 0.9)} ${base} A${f(s * 0.9)} ${s} 0 0 1 ${f(x + s * 0.9)} ${base} Z`} fill={body} />
    </g>
  )
}

/** clockwise arc from angle a0 to a1 (degrees) with an arrowhead at a1 */
function ArrowArc({ cx, cy, r, a0, a1, color, w = 12 }) {
  const rad = (d) => (d * Math.PI) / 180
  const p = (a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))]
  const [x0, y0] = p(a0)
  const [x1, y1] = p(a1)
  const T = [-Math.sin(rad(a1)), Math.cos(rad(a1))]
  const N = [Math.cos(rad(a1)), Math.sin(rad(a1))]
  const tip = [x1 + T[0] * 16, y1 + T[1] * 16]
  const b1 = [x1 + N[0] * 13, y1 + N[1] * 13]
  const b2 = [x1 - N[0] * 13, y1 - N[1] * 13]
  return (
    <g>
      <path d={`M${f(x0)} ${f(y0)} A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${f(tip[0])},${f(tip[1])} ${f(b1[0])},${f(b1[1])} ${f(b2[0])},${f(b2[1])}`} fill={color} />
    </g>
  )
}

const Ground = ({ y = 262, color = C.ink, opacity = 1, x = 20, w = 360 }) => (
  <rect x={x} y={y} width={w} height="5" rx="2.5" fill={color} opacity={opacity} />
)

function Ribs({ x, y, w, h, step = 12 }) {
  const lines = []
  for (let i = x + step; i < x + w - 4; i += step) lines.push(<rect key={i} x={i} y={y + 6} width="2" height={h - 12} fill={C.ink} opacity=".16" />)
  return <g>{lines}</g>
}

function Coin({ cx, y }) {
  return (
    <g>
      <rect x={cx - 24} y={y - 10} width="48" height="12" fill={C.ember} />
      <ellipse cx={cx} cy={y + 2} rx="24" ry="6" fill={C.ember} />
      <ellipse cx={cx} cy={y - 10} rx="24" ry="6" fill={C.flame} />
    </g>
  )
}

const Check = ({ points, color = C.cream, w = 8 }) => (
  <polyline points={points} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
)

/* ───────────────────────── industries (400 × 300) ───────────────────────── */
const tiles = {
  health: () => (
    <>
      <circle cx="206" cy="140" r="100" fill={C.flame} />
      <rect x="182" y="68" width="48" height="144" rx="10" fill={C.paper} />
      <rect x="134" y="116" width="144" height="48" rx="10" fill={C.paper} />
      <polyline
        points="22,256 150,256 166,256 182,220 200,286 216,238 228,256 378,256"
        fill="none"
        stroke={C.ink}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="rotate(-35 76 66)">
        <path d="M76 54 H58 A12 12 0 0 0 58 78 H76 Z" fill={C.saffron} />
        <path d="M76 54 H94 A12 12 0 0 1 94 78 H76 Z" fill={C.navy} />
      </g>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={322 + c * 16} cy={44 + r * 16} r="3" fill={C.ink} />))}
    </>
  ),

  tech: () => {
    const o = [-44, -22, 0, 22, 44]
    return (
      <>
        <g fill="none" stroke={C.steelL} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M156 62 V40 H94" />
          <path d="M244 238 V262 H316" />
          <path d="M112 172 H70 V234" />
          <path d="M288 128 H334 V78" />
        </g>
        <circle cx="86" cy="40" r="8" fill={C.saffron} />
        <circle cx="324" cy="262" r="8" fill={C.flame} />
        <circle cx="70" cy="242" r="8" fill={C.paper} />
        <circle cx="334" cy="70" r="8" fill={C.paper} />
        {o.map((d) => (
          <g key={d} fill={C.paper}>
            <rect x={200 + d - 4} y="62" width="8" height="18" rx="2" />
            <rect x={200 + d - 4} y="220" width="8" height="18" rx="2" />
            <rect x="112" y={150 + d - 4} width="18" height="8" rx="2" />
            <rect x="270" y={150 + d - 4} width="18" height="8" rx="2" />
          </g>
        ))}
        <rect x="128" y="78" width="144" height="144" rx="18" fill={C.steel} />
        <rect x="164" y="114" width="72" height="72" rx="10" fill={C.saffron} />
        <circle cx="180" cy="130" r="5" fill={C.navy} />
      </>
    )
  },

  industry: () => (
    <>
      <path d={gearPath(306, 106, 60, 47, 10)} fill={C.navy} />
      <circle cx="306" cy="106" r="17" fill={C.saffron} />
      <circle cx="224" cy="92" r="13" fill={C.paper} />
      <circle cx="206" cy="64" r="18" fill={C.paper} />
      <circle cx="180" cy="34" r="23" fill={C.paper} />
      <rect x="214" y="110" width="26" height="152" fill={C.ink} />
      <polygon points="40,262 40,184 96,148 96,184 152,148 152,184 208,148 208,262" fill={C.ink} />
      {[58, 114, 170].map((x) => (
        <rect key={x} x={x} y="206" width="22" height="20" rx="2" fill={C.flame} />
      ))}
      <Ground />
    </>
  ),

  infra: () => (
    <>
      <rect x="0" y="176" width="400" height="16" fill={C.paper} />
      <path
        d="M0 192 H400 V300 H380 A50 50 0 0 0 280 300 H250 A50 50 0 0 0 150 300 H120 A50 50 0 0 0 20 300 H0 Z"
        fill={C.navy}
      />
      <rect x="34" y="130" width="86" height="46" fill={C.flame} />
      <Ribs x={34} y={130} w={86} h={46} />
      <rect x="122" y="130" width="86" height="46" fill={C.sand} />
      <Ribs x={122} y={130} w={86} h={46} />
      <rect x="78" y="84" width="86" height="46" fill={C.paper} />
      <Ribs x={78} y={84} w={86} h={46} />
      <rect x="300" y="36" width="10" height="140" fill={C.ink} />
      <rect x="226" y="36" width="150" height="9" fill={C.ink} />
      <rect x="354" y="45" width="20" height="16" fill={C.ink} />
      <rect x="252" y="45" width="3" height="47" fill={C.ink} />
      <rect x="225" y="92" width="58" height="34" fill={C.saffron} />
      <Ribs x={225} y={92} w={58} h={34} />
    </>
  ),

  finance: () => (
    <>
      <path d="M64 262 A136 136 0 0 1 336 262 Z" fill={C.saffron} />
      <polygon points="112,108 200,60 288,108" fill={C.navy} />
      <rect x="106" y="108" width="188" height="14" fill={C.navy} />
      {[126, 168, 214, 256].map((x) => (
        <rect key={x} x={x} y="130" width="18" height="96" fill={C.navy} />
      ))}
      <rect x="100" y="226" width="200" height="14" fill={C.navy} />
      <rect x="88" y="240" width="224" height="22" fill={C.navy} />
      <Coin cx={346} y={248} />
      <Coin cx={346} y={233} />
      <Coin cx={346} y={218} />
      <Ground />
    </>
  ),

  public: () => (
    <>
      <path d="M138 130 A62 62 0 0 1 262 130 Z" fill={C.paper} />
      <rect x="193" y="56" width="14" height="16" fill={C.paper} />
      <rect x="198" y="24" width="4" height="34" fill={C.paper} />
      <path d="M202 24 H238 L229 35 L238 46 H202 Z" fill={C.saffron} />
      <rect x="126" y="130" width="148" height="16" fill={C.paper} />
      {[142, 169, 196, 223, 250].map((x) => (
        <rect key={x} x={x - 2} y="146" width="12" height="70" fill={C.paper} />
      ))}
      <rect x="116" y="216" width="168" height="12" fill={C.paper} />
      {[
        [56, C.navy],
        [128, C.saffron],
        [200, C.cream],
        [272, C.navy],
        [344, C.saffron],
      ].map(([x, c]) => (
        <Person key={x} x={x} base={300} s={26} body={c} />
      ))}
    </>
  ),

  retail: () => (
    <>
      <rect x="82" y="112" width="236" height="150" fill={C.paper} />
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 70 + i * 32.5
        const col = i % 2 ? C.saffron : C.flame
        return (
          <g key={i} fill={col}>
            <rect x={x} y="80" width="32.6" height="30" />
            <path d={`M${x} 110 A16.25 16.25 0 0 0 ${x + 32.5} 110 Z`} />
          </g>
        )
      })}
      <rect x="64" y="72" width="272" height="10" rx="3" fill={C.paper} />
      {[100, 238].map((x) => (
        <g key={x}>
          <rect x={x} y="146" width="62" height="54" fill={C.steel} />
          <rect x={x + 29.5} y="146" width="3" height="54" fill={C.paper} />
          <rect x={x} y="171.5" width="62" height="3" fill={C.paper} />
        </g>
      ))}
      <rect x="176" y="166" width="48" height="96" fill={C.navy2} />
      <circle cx="214" cy="216" r="3.5" fill={C.saffron} />
      <rect x="292" y="196" width="70" height="66" rx="4" fill={C.saffron} />
      <path d="M309 196 A18 18 0 0 1 345 196" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <Ground color={C.paper} opacity={0.3} />
    </>
  ),

  /* ───────────────────────── practices (400 × 300) ───────────────────────── */
  panindia: () => (
    <>
      {[46, 92, 138].map((r) => (
        <circle key={r} cx="200" cy="150" r={r} fill="none" stroke={C.cream} strokeOpacity=".28" strokeWidth="2" />
      ))}
      <path
        d="M112 120 L200 172 L300 210 M200 172 L266 98"
        fill="none"
        stroke={C.cream}
        strokeWidth="3"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />
      {[
        [150, 232],
        [84, 200],
        [334, 132],
        [240, 254],
        [150, 70],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={C.cream} opacity=".8" />
      ))}
      <path d={pinPath(112, 120, 18)} fill={C.saffron} />
      <circle cx="112" cy={pinHole(120, 18)} r="7" fill={C.ember} />
      <path d={pinPath(266, 98, 15)} fill={C.saffron} />
      <circle cx="266" cy={pinHole(98, 15)} r="6" fill={C.ember} />
      <path d={pinPath(300, 210, 20)} fill={C.navy} />
      <circle cx="300" cy={pinHole(210, 20)} r="8" fill={C.cream} />
      <path d={pinPath(200, 172, 28)} fill={C.cream} />
      <circle cx="200" cy={pinHole(172, 28)} r="11" fill={C.ember} />
    </>
  ),

  campus: () => (
    <>
      <path d={archPath(116, 40, 168, 262)} fill={C.sand} />
      <path d="M148 138 V182 Q200 210 252 182 V138 L200 158 Z" fill={C.ink} />
      <polygon points="200,80 300,120 200,160 100,120" fill={C.navy} />
      <path d="M200 120 L282 130 V174" fill="none" stroke={C.saffron} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="200" cy="120" r="6" fill={C.saffron} />
      <rect x="276" y="172" width="12" height="24" rx="3" fill={C.saffron} />
      <rect x="128" y="216" width="150" height="20" rx="3" fill={C.flame} />
      <rect x="138" y="223" width="110" height="3" fill={C.paper} opacity=".7" />
      <rect x="116" y="238" width="168" height="24" rx="3" fill={C.steel} />
      <rect x="128" y="247" width="120" height="3" fill={C.paper} opacity=".6" />
      <Ground />
    </>
  ),

  executive: () => (
    <>
      <rect x="292" y="168" width="20" height="94" fill={C.steel} />
      <rect x="320" y="136" width="20" height="126" fill={C.steel} />
      <rect x="348" y="96" width="20" height="166" fill={C.saffron} />
      <circle cx="172" cy="132" r="66" fill={C.navy2} />
      <circle cx="172" cy="112" r="16" fill={C.flame} />
      <path d="M140 166 A32 28 0 0 1 204 166 Z" fill={C.flame} />
      <circle cx="172" cy="132" r="66" fill="none" stroke={C.paper} strokeWidth="14" />
      <line x1="221" y1="181" x2="256" y2="216" stroke={C.paper} strokeWidth="16" strokeLinecap="round" />
      <line x1="250" y1="210" x2="284" y2="244" stroke={C.saffron} strokeWidth="22" strokeLinecap="round" />
      <Ground color={C.paper} opacity={0.3} />
    </>
  ),

  bulk: () => {
    const cols = [80, 140, 200, 260, 320]
    const rows = [108, 176, 244]
    const pal = [
      [C.navy, C.navy, C.ember, C.navy, C.cream],
      [C.cream, C.navy, C.navy, C.ember, C.navy],
      [C.navy, C.ember, C.navy, C.cream, C.navy],
    ]
    return (
      <>
        {rows.map((y, r) => cols.map((x, c) => <Person key={`${r}${c}`} x={x} base={y} s={24} body={pal[r][c]} />))}
      </>
    )
  },

  bgv: () => (
    <>
      <rect x="84" y="66" width="216" height="148" rx="14" fill={C.paper} />
      <path d="M84 96 V80 A14 14 0 0 1 98 66 H286 A14 14 0 0 1 300 80 V96 Z" fill={C.navy} />
      <rect x="104" y="112" width="58" height="76" rx="6" fill={C.sand} />
      <circle cx="133" cy="140" r="12" fill={C.navy} />
      <path d="M111 188 A22 20 0 0 1 155 188 Z" fill={C.navy} />
      <rect x="178" y="118" width="98" height="9" rx="4.5" fill={C.ink} opacity=".75" />
      <rect x="178" y="138" width="74" height="9" rx="4.5" fill={C.ink} opacity=".45" />
      <rect x="178" y="158" width="86" height="9" rx="4.5" fill={C.ink} opacity=".45" />
      <path d="M288 148 L332 164 V198 C332 228 312 248 288 258 C264 248 244 228 244 198 V164 Z" fill={C.flame} />
      <Check points="268,202 283,217 310,188" />
    </>
  ),

  payroll: () => (
    <>
      <rect x="152" y="40" width="142" height="186" rx="10" fill={C.steel} />
      <rect x="122" y="60" width="142" height="186" rx="10" fill={C.paper} />
      <rect x="142" y="90" width="96" height="8" rx="4" fill={C.ink} opacity=".75" />
      <rect x="142" y="110" width="78" height="8" rx="4" fill={C.ink} opacity=".4" />
      <rect x="142" y="130" width="90" height="8" rx="4" fill={C.ink} opacity=".4" />
      <rect x="142" y="150" width="62" height="8" rx="4" fill={C.ink} opacity=".4" />
      <rect x="142" y="190" width="100" height="12" rx="3" fill={C.navy} />
      <circle cx="272" cy="214" r="42" fill={C.flame} />
      <circle cx="272" cy="214" r="32" fill="none" stroke={C.cream} strokeWidth="3" />
      <Check points="256,214 268,226 290,202" w={7} />
    </>
  ),

  global: () => (
    <>
      <ellipse
        cx="200"
        cy="150"
        rx="160"
        ry="58"
        transform="rotate(-16 200 150)"
        fill="none"
        stroke={C.saffron}
        strokeWidth="3"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <circle cx="200" cy="150" r="84" fill={C.steel} />
      <g fill="none" stroke={C.navy} strokeWidth="3">
        <ellipse cx="200" cy="150" rx="38" ry="84" />
        <line x1="200" y1="66" x2="200" y2="234" />
        <line x1="116" y1="150" x2="284" y2="150" />
        <line x1="127" y1="108" x2="273" y2="108" />
        <line x1="127" y1="192" x2="273" y2="192" />
      </g>
      <path d="M170 124 Q218 116 236 178" fill="none" stroke={C.cream} strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
      <circle cx="170" cy="124" r="7" fill={C.flame} />
      <circle cx="236" cy="178" r="7" fill={C.saffron} />
      <g transform="translate(310 80) rotate(7) scale(1.4)" fill={C.cream}>
        <path d="M-22 0 L16 -3.5 Q26 0 16 3.5 Z" />
        <path d="M-2 -2 L-12 -20 H-4 L10 -2 Z" />
        <path d="M-2 2 L-12 20 H-4 L10 2 Z" />
        <path d="M-19 -1 L-25 -10 H-20 L-13 -1 Z" />
      </g>
    </>
  ),
}

/* ───────────────────────── services (400 × 460) ───────────────────────── */
const stage = {
  permanent: () => (
    <>
      <path d={archPath(84, 70, 232, 420)} fill={C.flame} />
      <rect x="150" y="190" width="100" height="126" rx="24" fill={C.navy} />
      <rect x="172" y="216" width="56" height="34" rx="5" fill={C.paper} />
      <rect x="182" y="226" width="36" height="5" rx="2.5" fill={C.ink} />
      <rect x="182" y="236" width="24" height="5" rx="2.5" fill={C.ink} opacity=".5" />
      <rect x="136" y="306" width="128" height="30" rx="12" fill={C.navy2} />
      <rect x="194" y="336" width="12" height="44" fill={C.navy} />
      <path d="M200 380 L146 404 M200 380 L254 404 M200 380 L200 408" stroke={C.navy} strokeWidth="10" strokeLinecap="round" />
      <circle cx="146" cy="408" r="8" fill={C.ink} />
      <circle cx="254" cy="408" r="8" fill={C.ink} />
      <circle cx="200" cy="412" r="8" fill={C.ink} />
      <circle cx="300" cy="118" r="34" fill={C.saffron} />
      <Check points="284,118 296,130 318,106" color={C.navy} w={7} />
      <Ground y={420} x={40} w={320} />
    </>
  ),

  contract: () => {
    const xs = [83, 129, 175, 221, 267]
    const ys = [222, 262, 302, 342]
    return (
      <>
        <rect x="58" y="150" width="270" height="250" rx="18" fill={C.paper} />
        <path d="M58 204 V168 A18 18 0 0 1 76 150 H310 A18 18 0 0 1 328 168 V204 Z" fill={C.flame} />
        <rect x="112" y="132" width="14" height="40" rx="7" fill={C.ink} />
        <rect x="258" y="132" width="14" height="40" rx="7" fill={C.ink} />
        {ys.map((y) => xs.map((x) => <rect key={`${x}${y}`} x={x} y={y} width="36" height="30" rx="6" fill={C.sand} />))}
        <rect x="129" y="262" width="128" height="30" rx="15" fill={C.saffron} />
        <rect x="175" y="302" width="128" height="30" rx="15" fill={C.flame} />
        <rect x="83" y="342" width="128" height="30" rx="15" fill={C.steel} />
        <circle cx="318" cy="136" r="58" fill={C.saffron} />
        <circle cx="318" cy="136" r="46" fill={C.paper} />
        {[0, 90, 180, 270].map((a) => (
          <rect key={a} x="316" y="94" width="4" height="10" rx="2" fill={C.ink} transform={`rotate(${a} 318 136)`} />
        ))}
        <line x1="318" y1="136" x2="318" y2="106" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
        <line x1="318" y1="136" x2="340" y2="148" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
        <circle cx="318" cy="136" r="5" fill={C.flame} />
      </>
    )
  },

  outsourcing: () => (
    <>
      <ArrowArc cx={200} cy={112} r={64} a0={200} a1={330} color={C.saffron} />
      <ArrowArc cx={200} cy={112} r={64} a0={20} a1={150} color={C.saffron} />
      <path d={gearPath(200, 112, 32, 24, 8)} fill={C.flame} />
      <circle cx="200" cy="112" r="10" fill={C.steel} />
      <rect x="104" y="200" width="116" height="220" fill={C.paper} />
      {[0, 1, 2].map((c) =>
        [0, 1, 2, 3, 4, 5].map((r) => <rect key={`${c}${r}`} x={120 + c * 32} y={218 + r * 32} width="20" height="18" fill={C.navy} />),
      )}
      <rect x="230" y="262" width="88" height="158" fill={C.sand} />
      {[0, 1].map((c) =>
        [0, 1, 2, 3].map((r) => <rect key={`${c}${r}`} x={246 + c * 34} y={280 + r * 34} width="22" height="20" fill={C.steel} />),
      )}
      <Ground y={420} x={40} w={320} />
    </>
  ),

  consulting: () => {
    const l2 = [136, 200, 264]
    const l2c = [C.saffron, C.navy, C.steel]
    return (
      <>
        <rect x="76" y="78" width="248" height="340" rx="18" fill={C.sand} />
        <rect x="98" y="110" width="204" height="290" rx="10" fill={C.paper} />
        <rect x="160" y="60" width="80" height="36" rx="10" fill={C.navy} />
        <g stroke={C.ink} strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M200 194 V222 M136 222 H264 M136 222 V244 M200 222 V244 M264 222 V244" />
          {l2.map((x) => (
            <path key={x} d={`M${x} 284 V300 M${x - 18} 300 H${x + 18} M${x - 18} 300 V312 M${x + 18} 300 V312`} />
          ))}
        </g>
        <circle cx="200" cy="168" r="26" fill={C.flame} />
        {l2.map((x, i) => (
          <circle key={x} cx={x} cy="264" r="20" fill={l2c[i]} />
        ))}
        {l2.map((x, i) => (
          <g key={x}>
            <circle cx={x - 18} cy="322" r="10" fill={i === 1 ? C.flame : C.ink} />
            <circle cx={x + 18} cy="322" r="10" fill={C.ink} />
          </g>
        ))}
        <rect x="128" y="352" width="144" height="7" rx="3.5" fill={C.ink} opacity=".35" />
        <rect x="128" y="368" width="104" height="7" rx="3.5" fill={C.ink} opacity=".35" />
        <g transform="rotate(32 320 360)">
          <rect x="311" y="290" width="18" height="108" rx="5" fill={C.saffron} />
          <rect x="311" y="290" width="18" height="20" rx="5" fill={C.navy} />
          <polygon points="311,398 329,398 320,420" fill={C.ink} />
        </g>
      </>
    )
  },

  training: () => (
    <>
      <circle cx="112" cy="140" r="62" fill={C.flame} />
      <path d="M52 420 V360 H126 V300 H200 V240 H274 V180 H348 V420 Z" fill={C.paper} />
      {[
        [52, 360],
        [126, 300],
        [200, 240],
        [274, 180],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="74" height="8" fill={C.saffron} />
      ))}
      <rect x="320" y="94" width="4" height="86" fill={C.paper} />
      <path d="M324 94 H366 L356 108 L366 122 H324 Z" fill={C.flame} />
      <Person x={163} base={300} s={22} body={C.saffron} />
      <Ground y={420} x={40} w={320} color={C.paper} opacity={0.3} />
    </>
  ),
}

/** <Illo name="health" /> — decorative, so hidden from assistive tech (cards carry the text). */
export default function Illo({ name, className = '' }) {
  const isStage = name in stage
  const draw = isStage ? stage[name] : tiles[name]
  if (!draw) return null
  return (
    <svg className={className} viewBox={isStage ? '0 0 400 460' : '0 0 400 300'} aria-hidden="true" focusable="false">
      {draw()}
    </svg>
  )
}
