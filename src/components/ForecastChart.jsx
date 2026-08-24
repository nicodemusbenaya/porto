import { motion, useReducedMotion } from 'motion/react'

const ACTUAL =
  'M40 176 C84 148, 116 194, 152 166 C186 140, 214 122, 246 140 C272 154, 292 152, 310 136'
const FORECAST =
  'M310 136 C334 116, 356 128, 382 112 C410 94, 436 108, 462 92 C478 82, 492 88, 504 80'
const BAND =
  'M310 136 C334 104, 356 112, 382 92 C410 70, 436 86, 462 66 C478 56, 492 60, 504 52 L504 106 C492 114, 478 110, 462 118 C436 132, 410 122, 382 134 C356 148, 334 130, 310 162 Z'

/**
 * Line chart showing actual demand vs a forecast with confidence band.
 * Used in the hero (light) and inside the electricity project card (dark).
 */
export default function ForecastChart({ dark = false, chrome = true }) {
  const reduce = useReducedMotion()

  const gridStroke = dark ? 'rgb(255 255 255 / 0.09)' : 'var(--color-line)'
  const actualStroke = dark ? '#e7f2f5' : 'var(--color-ink)'
  const forecastStroke = dark ? 'var(--color-accent-bright)' : 'var(--color-accent)'
  const labelFill = dark ? 'rgb(255 255 255 / 0.45)' : 'var(--color-ink-soft)'

  const draw = (delay) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 1.8, delay, ease: 'easeInOut' },
        }

  return (
    <div className="w-full">
      <svg viewBox="0 0 520 240" className="block w-full" role="img" aria-label="Line chart comparing actual electricity demand with a fifteen day forecast">
        {[40, 100, 160, 220].map((y) => (
          <line key={y} x1="40" y1={y} x2="505" y2={y} stroke={gridStroke} strokeWidth="1" />
        ))}

        <motion.path d={BAND} fill={forecastStroke} opacity={dark ? 0.14 : 0.08} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: dark ? 0.14 : 0.08 }} transition={{ duration: 0.9, delay: 1.3 }} />

        {/* today marker */}
        <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1 }}>
          <line x1="310" y1="24" x2="310" y2="226" stroke={labelFill} strokeWidth="1" strokeDasharray="3 5" />
          <text x="310" y="16" textAnchor="middle" fontSize="10" fill={labelFill} fontFamily="ui-monospace, monospace">
            now
          </text>
        </motion.g>

        <motion.path d={ACTUAL} fill="none" stroke={actualStroke} strokeWidth="2.5" strokeLinecap="round" {...draw(0.3)} />
        <motion.path d={FORECAST} fill="none" stroke={forecastStroke} strokeWidth="2.5" strokeLinecap="round" {...draw(1.1)} />

        <motion.circle cx="504" cy="80" r="9" fill={forecastStroke} opacity="0.25" initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 2.6 }} style={{ transformOrigin: '504px 80px' }} />
        <circle cx="504" cy="80" r="4" fill={forecastStroke} />
      </svg>

      {chrome && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5 text-xs text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-5 rounded-full bg-ink" />
              Actual
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-5 rounded-full bg-accent" />
              Forecast
            </span>
          </div>
          <p className="font-mono text-[11px] text-ink-soft">day 01 &rarr; day 15</p>
        </div>
      )}
    </div>
  )
}
