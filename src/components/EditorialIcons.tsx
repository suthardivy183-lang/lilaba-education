export function BrandLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[11px] bg-[#173E30] text-[#FAF7F0] shadow-xs ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
        <path
          d="M10 8V23.5H23"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="21.5" cy="10.5" r="3" fill="#F2B830" />
      </svg>
    </span>
  )
}

export function HeroRibbonSticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 64" fill="none" aria-hidden="true" className={className}>
      <path d="M18 36L12 58L22 52L28 60L32 38" fill="#D4653F" />
      <path d="M38 36L44 58L34 52L28 60L24 38" fill="#E37C58" />
      <circle cx="28" cy="24" r="17" fill="#F2B830" />
      <circle cx="28" cy="24" r="12.5" stroke="#FAF7F0" strokeWidth="2" strokeDasharray="3 3" />
      <path
        d="M28 16.5L30.2 21L35.2 21.7L31.6 25.2L32.5 30.1L28 27.8L23.5 30.1L24.4 25.2L20.8 21.7L25.8 21L28 16.5Z"
        fill="#FAF7F0"
      />
    </svg>
  )
}

export function PillarIcon({ type }: { type: 'clarity' | 'attention' | 'confidence' }) {
  if (type === 'clarity') {
    return (
      <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className="w-11 h-11 shrink-0">
        <rect x="4" y="4" width="36" height="36" rx="12" fill="#F3EFE6" />
        <path
          d="M22 12L33 17.5L22 23L11 17.5L22 12Z"
          fill="#173E30"
        />
        <path
          d="M15 20.5V27.5C15 29.2 18.1 31 22 31C25.9 31 29 29.2 29 27.5V20.5"
          stroke="#173E30"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="25.5" r="2.5" fill="#F2B830" />
      </svg>
    )
  }

  if (type === 'attention') {
    return (
      <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className="w-11 h-11 shrink-0">
        <rect x="4" y="4" width="36" height="36" rx="12" fill="#EEF2FE" />
        <circle cx="22" cy="22" r="5" fill="#3B6AF5" />
        <circle cx="22" cy="22" r="10.5" stroke="#3B6AF5" strokeWidth="2" strokeDasharray="3 3.5" />
        <circle cx="22" cy="11.5" r="2.2" fill="#D4653F" />
        <circle cx="32.5" cy="22" r="2.2" fill="#F2B830" />
        <circle cx="13" cy="28" r="2.2" fill="#173E30" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className="w-11 h-11 shrink-0">
      <rect x="4" y="4" width="36" height="36" rx="12" fill="#FDEEE8" />
      <path
        d="M14 28.5L20 22.5L24.5 26.5L31.5 16.5"
        stroke="#D4653F"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 16.5H31.5V21.5"
        stroke="#D4653F"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="28.5" r="2.4" fill="#173E30" />
    </svg>
  )
}
