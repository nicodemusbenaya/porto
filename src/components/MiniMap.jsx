import { motion, useReducedMotion } from 'motion/react'

const pins = [
  { x: 150, y: 232, color: '#f59e0b', delay: 0.5 },
  { x: 330, y: 150, color: '#dc2626', delay: 0.65 },
  { x: 250, y: 92, color: '#22d3ee', delay: 0.8 },
  { x: 430, y: 292, color: '#f59e0b', delay: 0.95 },
]

/** Stylised map panel with a route and road-damage report pins. */
export default function MiniMap() {
  const reduce = useReducedMotion()

  return (
    <div className="relative h-full min-h-[280px] w-full bg-[#edf3f5]">
      <svg viewBox="0 0 560 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Stylised map with pinned road damage reports around a highlighted route">
        <rect width="560" height="400" fill="#edf3f5" />
        <rect x="384" y="244" width="128" height="104" rx="12" fill="#dcece2" />

        <g stroke="#dbe4e8" strokeLinecap="round">
          <line x1="0" y1="72" x2="560" y2="72" strokeWidth="2" />
          <line x1="0" y1="152" x2="560" y2="152" strokeWidth="6" />
          <line x1="0" y1="232" x2="560" y2="232" strokeWidth="2" />
          <line x1="0" y1="312" x2="560" y2="312" strokeWidth="4" />
          <line x1="92" y1="0" x2="92" y2="400" strokeWidth="2" />
          <line x1="204" y1="0" x2="204" y2="400" strokeWidth="3" />
          <line x1="332" y1="0" x2="332" y2="400" strokeWidth="6" />
          <line x1="452" y1="0" x2="452" y2="400" strokeWidth="2" />
        </g>

        <path
          d="M64 312 L204 312 L204 152 L332 152 L332 72 L472 72"
          fill="none"
          stroke="#0891b2"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />

        {pins.map((pin) => (
          <motion.g
            key={`${pin.x}-${pin.y}`}
            initial={reduce ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: pin.delay }}
          >
            <circle cx={pin.x} cy={pin.y} r="8" fill={pin.color} stroke="#ffffff" strokeWidth="2.5" />
            <circle cx={pin.x} cy={pin.y} r="2.5" fill="#ffffff" />
          </motion.g>
        ))}

        <motion.g initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 1.15 }} style={{ transformOrigin: '486px 118px' }}>
          <circle cx="486" cy="118" r="17" fill="#0c1a1f" opacity="0.88" />
          <text x="486" y="122" textAnchor="middle" fontSize="11" fill="#ffffff" fontFamily="ui-monospace, monospace">
            +12
          </text>
        </motion.g>

        <g opacity="0.55">
          <line x1="470" y1="376" x2="528" y2="376" stroke="#465d66" strokeWidth="2" />
          <text x="499" y="368" textAnchor="middle" fontSize="10" fill="#465d66" fontFamily="ui-monospace, monospace">
            500 m
          </text>
        </g>
      </svg>

      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1.5 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span className="text-xs font-medium text-ink">Live reports · Jakarta Selatan</span>
      </div>
    </div>
  )
}
