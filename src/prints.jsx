import { useId } from 'react'

// The inks the shop "owns". Each print uses three of them, one screen per ink.
const INK = {
  marigold: '#ffb000', vermilion: '#e8452c', leaf: '#17714a',
  blue: '#2742c9', pink: '#f58cae', night: '#171d4d',
}

const rays = Array.from({ length: 12 }, (_, i) => i * 30)
const drops = [[40, 40], [95, 70], [150, 35], [205, 80], [255, 45], [65, 120], [125, 140], [185, 125], [235, 150], [30, 170], [270, 110]]

// layers[0] is printed first, layers[2] last. `wall` is the page colour behind the print.
export const PRINTS = [
  {
    id: 'mango', name: 'Mango season', wall: INK.leaf, onWall: '#f8f7f0',
    layers: [
      ['marigold', <path d="M150 112C232 104 270 196 238 280C208 356 106 372 72 306C34 232 72 120 150 112Z" />],
      ['vermilion', <path d="M208 130C270 180 262 274 214 324C150 372 92 344 82 322C170 318 232 246 208 130Z" />],
      ['leaf', <><path d="M152 114C150 62 186 36 248 38C236 88 204 114 152 114Z" /><path d="M147 118L140 66L152 64L158 116Z" /></>],
    ],
  },
  {
    id: 'umbrella', name: 'First rain', wall: INK.blue, onWall: '#f8f7f0',
    layers: [
      ['blue', <>{drops.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}q10 17 0 23q-10-6 0-23Z`} />)}</>],
      ['vermilion', <path d="M40 260C40 190 90 150 150 150s110 40 110 110q-27-26-55 0q-27-26-55 0q-28-26-55 0q-28-26-55 0Z" />],
      ['night', <><path d="M146 134h8v18h-8Z" /><path d="M146 250h8v102a26 26 0 0 1-52 0h9a17 17 0 0 0 35 0V250Z" /></>],
    ],
  },
  {
    id: 'kite', name: 'Terrace kite', wall: INK.vermilion, onWall: '#fffdf6',
    layers: [
      ['pink', <circle cx="96" cy="112" r="62" />],
      ['blue', <path d="M172 62L252 166L172 282Z" />],
      ['marigold', <><path d="M172 62V282L92 166Z" /><path d="M172 282l24 30h-48Z" /><path d="M172 306c40 30-60 45-24 78" fill="none" stroke={INK.marigold} strokeWidth="6" /></>],
    ],
  },
  {
    id: 'fan', name: 'Ceiling fan, speed 5', wall: INK.marigold, onWall: '#171d4d',
    layers: [
      ['marigold', <circle cx="150" cy="212" r="126" />],
      ['pink', <>{rays.map((a) => <path key={a} transform={`rotate(${a} 150 212)`} d="M150 212L138 90h24Z" opacity="0.8" />)}</>],
      ['night', <>{[10, 130, 250].map((a) => <path key={a} transform={`rotate(${a} 150 212)`} d="M140 200C106 150 112 96 150 82C188 98 190 152 162 200Z" />)}<circle cx="150" cy="212" r="26" /></>],
    ],
  },
  {
    id: 'roof', name: 'Rain on tin', wall: INK.night, onWall: '#f8f7f0',
    layers: [
      ['blue', <>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${34 + i * 32} 60l-16 120h7l16-120Z`} />)}</>],
      ['vermilion', <path d="M20 280L150 180L280 280Z" />],
      ['night', <><path fillRule="evenodd" d="M46 288H254V368H46ZM128 312h44v56h-44ZM68 308h36v28H68ZM196 308h36v28h-36Z" /><rect x="20" y="278" width="260" height="10" /></>],
    ],
  },
  {
    id: 'candle', name: 'Power cut', wall: '#7a2352', onWall: '#f8f7f0',
    layers: [
      ['night', <rect x="24" y="30" width="252" height="318" />],
      ['marigold', <><path d="M150 82C196 140 196 196 150 210C104 196 104 140 150 82Z" /><rect x="118" y="218" width="64" height="130" /></>],
      ['vermilion', <><path d="M150 138C172 166 172 194 150 202C128 194 128 166 150 138Z" /><path d="M118 218h64v26q-10 24-20 0q-12 40-24 0q-10 16-20 0Z" /></>],
    ],
  },
]

// `pulls` = how many inks have been printed so far (1 to 3).
export function Print({ print, pulls = 3, grain = false, title, className = '' }) {
  const id = useId()
  return (
    <svg viewBox="0 0 300 424" className={className} role="img" aria-label={title ?? `${print.name} print`}>
      <rect width="300" height="424" fill="#f8f7f0" />
      {print.layers.slice(0, pulls).map(([ink, shape], i) => (
        // the last screen on night backgrounds has to cover, so only overlaps on pale paper multiply
        <g key={ink} fill={INK[ink]} style={{ mixBlendMode: print.id === 'candle' ? 'normal' : 'multiply' }} transform={i === 1 ? 'translate(2 1)' : undefined}>
          {shape}
        </g>
      ))}
      <text x="24" y="398" fontSize="21" fontWeight="800" fill="#171d4d" style={{ fontStretch: '75%' }}>{print.name}</text>
      {grain && (
        <>
          <filter id={id}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
            <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.15  0 0 0 0.5 0" />
          </filter>
          <rect width="300" height="424" filter={`url(#${id})`} opacity="0.35" />
        </>
      )}
    </svg>
  )
}

export const inkName = { marigold: 'Marigold', vermilion: 'Vermilion', leaf: 'Leaf green', blue: 'Cobalt', pink: 'Pink', night: 'Night blue' }
export const inkHex = INK
