import { cn } from "@/lib/utils"

/**
 * Sharp geometric security shield containing interlocking "KW" letters.
 * Rendered as crisp SVG so it stays razor-sharp at institutional scale.
 */
export function KwLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="KYC-WERK Wappen"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="kw-gold" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#b1905f" />
          <stop offset="0.5" stopColor="#e6d3a8" />
          <stop offset="1" stopColor="#a8875a" />
        </linearGradient>
      </defs>
      {/* Shield outline */}
      <path
        d="M32 3 L57 12 V30 C57 45 46 55 32 61 C18 55 7 45 7 30 V12 Z"
        stroke="url(#kw-gold)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Interlocking KW letters */}
      <path
        d="M20 20 V44 M20 32 L30 20 M20 32 L30 44"
        stroke="url(#kw-gold)"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
      <path
        d="M33 20 L38 44 L43 28 L48 44 L53 20"
        stroke="url(#kw-gold)"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="round"
      />
    </svg>
  )
}
