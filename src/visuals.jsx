// Small project illustrations drawn in SVG.
const stroke = '#26251e'

export function MapViz() {
  const pins = [[90, 70, 'h'], [170, 110, 'm'], [230, 60, 'l'], [130, 135, 'h'], [260, 130, 'm']]
  const color = { h: '#c2410c', m: '#d97706', l: '#2456d6' }
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Map with damage reports">
      <path d="M0 120 C60 100, 100 150, 160 120 S260 80, 320 100" stroke={stroke} strokeOpacity=".18" strokeWidth="14" fill="none" />
      <path d="M120 0 C130 60, 180 90, 190 180" stroke={stroke} strokeOpacity=".18" strokeWidth="10" fill="none" />
      <path d="M0 40 L320 70" stroke={stroke} strokeOpacity=".1" strokeWidth="6" fill="none" />
      {pins.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="14" fill={color[s]} opacity=".15" />
          <path d="M0 6 C-6 -2,-7 -5,-7 -8 a7 7 0 0 1 14 0 c0 3,-1 6,-7 14z" fill={color[s]} transform="translate(0 -6)" />
        </g>
      ))}
    </svg>
  )
}

export function Bars() {
  const models = [
    { name: 'BiLSTM', f1: 0.82, params: '0.47M', hl: true },
    { name: 'IndoBERT', f1: 0.803, params: '124M' },
    { name: 'TF-IDF', f1: 0.832, params: 'ref' },
  ]
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="F1 score comparison">
      {models.map((m, i) => {
        const w = (m.f1 - 0.7) * 1500
        return (
          <g key={m.name} transform={`translate(20 ${36 + i * 44})`} fontFamily="JetBrains Mono Variable">
            <text y="-6" fontSize="10" fill={stroke} opacity=".6">{m.name} · {m.params}</text>
            <rect width="280" height="16" rx="8" fill={stroke} opacity=".07" />
            <rect width={w} height="16" rx="8" fill={m.hl ? '#2456d6' : stroke} opacity={m.hl ? 1 : 0.3} />
            <text x={w + 8} y="12" fontSize="10" fill={stroke}>{m.f1.toFixed(2)}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function Pipeline() {
  const stages = [['Bronze', '#b4763a'], ['Silver', '#8a948f'], ['Gold', '#c59a2b']]
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Bronze silver gold pipeline">
      {stages.map(([label, c], i) => (
        <g key={label} transform={`translate(${18 + i * 100} 60)`}>
          <rect width="84" height="60" rx="14" fill="#f7f7f5" stroke={c} strokeWidth="2" />
          <circle cx="16" cy="18" r="5" fill={c} />
          <text x="42" y="40" textAnchor="middle" fontSize="12" fill={stroke} fontFamily="JetBrains Mono Variable">{label}</text>
          {i < 2 && <path d="M88 30 h8 m-4 -4 l4 4 -4 4" stroke={stroke} strokeOpacity=".4" fill="none" strokeWidth="1.5" />}
        </g>
      ))}
      <path d="M160 124 v24 h-60" stroke={stroke} strokeOpacity=".3" fill="none" strokeDasharray="3 3" />
      <text x="96" y="152" textAnchor="end" fontSize="10" fill={stroke} opacity=".6" fontFamily="JetBrains Mono Variable">MLflow model</text>
      <path d="M260 124 v24 h20" stroke={stroke} strokeOpacity=".3" fill="none" strokeDasharray="3 3" />
      <text x="284" y="152" fontSize="10" fill={stroke} opacity=".6" fontFamily="JetBrains Mono Variable">dash</text>
    </svg>
  )
}

export function Forecast() {
  const actual = [70, 62, 76, 58, 66, 50, 60, 48, 56]
  const pred = [56, 44, 52, 40, 48, 38]
  const pts = (arr, x0) => arr.map((y, i) => `${x0 + i * 20},${y + 40}`).join(' ')
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label="Forecast chart">
      <rect x="180" y="20" width="120" height="140" rx="10" fill="#2456d6" opacity=".08" />
      <polyline points={pts(actual, 20)} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <polyline points={pts(pred, 180)} fill="none" stroke="#2456d6" strokeWidth="2.5" strokeDasharray="5 4" strokeLinejoin="round" />
      <path
        d={
          'M' +
          pred.map((y, i) => `${180 + i * 20},${y + 30}`).join(' L') +
          ' L' +
          pred.map((y, i) => `${180 + i * 20},${y + 50}`).reverse().join(' L') +
          'Z'
        }
        fill="#2456d6"
        opacity=".12"
      />
      <text x="290" y="34" textAnchor="end" fontSize="10" fill="#1c47b8" fontFamily="JetBrains Mono Variable">+15d</text>
    </svg>
  )
}

