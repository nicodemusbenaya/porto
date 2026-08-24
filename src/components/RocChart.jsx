/** ROC curve visual for the Spotify classification model. */
export default function RocChart() {
  return (
    <svg viewBox="0 0 320 240" className="block w-full" role="img" aria-label="ROC curve with area under the curve of 0.79">
      <line x1="48" y1="200" x2="288" y2="200" stroke="#c6d3d8" strokeWidth="1.5" />
      <line x1="48" y1="24" x2="48" y2="200" stroke="#c6d3d8" strokeWidth="1.5" />

      <line x1="48" y1="200" x2="288" y2="40" stroke="#9fb2ba" strokeWidth="1.5" strokeDasharray="4 6" />

      <path
        d="M48 200 C62 118, 118 74, 168 60 C212 48, 258 44, 288 42 L288 200 Z"
        fill="#0891b2"
        opacity="0.07"
      />
      <path
        d="M48 200 C62 118, 118 74, 168 60 C212 48, 258 44, 288 42"
        fill="none"
        stroke="#0891b2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="288" cy="42" r="4" fill="#0891b2" />

      <rect x="150" y="108" width="86" height="26" rx="13" fill="#0c1a1f" />
      <text x="193" y="125" textAnchor="middle" fontSize="12" fill="#22d3ee" fontFamily="ui-monospace, monospace">
        AUC 0.79
      </text>

      <text x="168" y="228" textAnchor="middle" fontSize="10" fill="#465d66" fontFamily="ui-monospace, monospace">
        false positive rate
      </text>
      <text x="18" y="120" fontSize="10" fill="#465d66" fontFamily="ui-monospace, monospace" transform="rotate(-90 18 120)">
        true positive rate
      </text>
    </svg>
  )
}
