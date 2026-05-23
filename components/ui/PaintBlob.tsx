import type { CSSProperties } from 'react'

const PATHS = [
  'M52 7 C77 3 97 25 93 51 C89 78 71 97 44 93 C19 89 3 67 8 41 C12 17 31 11 52 7 Z',
  'M50 6 C75 9 95 21 91 48 C87 75 75 95 46 91 C21 87 5 69 10 43 C14 19 27 3 50 6 Z',
  'M47 9 C71 4 92 19 91 46 C90 73 71 93 45 93 C18 93 5 71 10 43 C15 20 27 13 47 9 Z',
  'M54 8 C78 8 95 28 90 53 C85 79 65 95 41 90 C18 85 6 64 12 39 C17 18 33 9 54 8 Z',
]

interface PaintBlobProps {
  color?: string
  opacity?: number
  variant?: number
  className?: string
  style?: CSSProperties
}

/** Tache de peinture organique (SVG). Le « spread » est piloté par la classe (animate-paint-spread / animate-blob-float). */
export function PaintBlob({ color = '#C4903E', opacity = 1, variant = 0, className, style }: PaintBlobProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden>
      <path d={PATHS[variant % PATHS.length]} fill={color} fillOpacity={opacity} />
    </svg>
  )
}
