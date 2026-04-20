export default function Logo({ size = 40 }) {
  return (
    <svg width={size * 2.8} height={size} viewBox="0 0 140 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="22,4 38,4 46,18 38,32 22,32 14,18" fill="none" stroke="#00e5ff" strokeWidth="1.5" filter="url(#glow)"/>
      <path d="M27 10 L22 20 H28 L23 30 L35 17 H29 L34 10 Z" fill="#00e5ff" opacity="0.9"/>
      <circle cx="14" cy="18" r="2" fill="#ff6b00"/>
      <circle cx="46" cy="18" r="2" fill="#ff6b00"/>
      <circle cx="22" cy="4" r="2" fill="#00e5ff" opacity="0.6"/>
      <circle cx="38" cy="32" r="2" fill="#00e5ff" opacity="0.6"/>
      <line x1="46" y1="18" x2="54" y2="18" stroke="#ff6b00" strokeWidth="1.5"/>
      <line x1="14" y1="18" x2="6" y2="18" stroke="#00e5ff" strokeWidth="1.5"/>
      <circle cx="4" cy="18" r="1.5" fill="#00e5ff"/>
      <circle cx="56" cy="18" r="1.5" fill="#ff6b00"/>
      <text x="65" y="22" fontFamily="Orbitron,monospace" fontSize="16" fontWeight="900" fill="#00e5ff" letterSpacing="2" filter="url(#glow)">VOLT</text>
      <text x="65" y="36" fontFamily="Orbitron,monospace" fontSize="12" fontWeight="700" fill="#ff6b00" letterSpacing="4" filter="url(#glow2)">FIX</text>
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow2" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
    </svg>
  )
}