import type { CSSProperties } from 'react'
import { triggerButtonHaptic } from '../services/hapticsService.ts'
import type { BrandFontStyle, InterfaceMode } from '../types/music.ts'

export const EDIT_BRAND_NAME_EVENT = 'glasswave:edit-brand-name'

export const BRAND_FONT_OPTIONS: { id: BrandFontStyle; label: string }[] = [
  { id: 'auto', label: 'Theme Auto' },
  { id: 'modern', label: 'Modern' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'script', label: 'Script' },
  { id: 'serif', label: 'Serif' },
  { id: 'mono', label: 'Mono' },
  { id: 'bold', label: 'Bold' },
]

interface VanshBrandMarkProps {
  theme: InterfaceMode
  name?: string
  fontStyle?: BrandFontStyle
  visible?: boolean
  editable?: boolean
  className?: string
}

const FONT_STYLES: Record<InterfaceMode, { style: CSSProperties; className: string }> = {
  standard: {
    style: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    },
    className: 'text-[18px] font-semibold tracking-tight text-white/92',
  },
  'super-glass': {
    style: {
      fontFamily: '"SF Pro Rounded", "Avenir Next", "Nunito", system-ui, sans-serif',
    },
    className:
      'text-[15px] font-light uppercase tracking-[0.26em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.45)]',
  },
  'full-bleed': {
    style: {
      fontFamily: '"Snell Roundhand", "Brush Script MT", "Segoe Script", Georgia, cursive',
    },
    className:
      'text-[22px] font-semibold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]',
  },
  'coverflow-deck': {
    style: {
      fontFamily: '"SF Pro Rounded", "Helvetica Neue", -apple-system, sans-serif',
    },
    className:
      'text-[17px] font-bold tracking-[0.04em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]',
  },
  'nebula-orb': {
    style: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
    },
    className:
      'text-[18px] font-bold tracking-[-0.03em] text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]',
  },
  'turntable-pro': {
    style: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    },
    className:
      'text-[16px] font-semibold uppercase tracking-[0.22em] text-white/82 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]',
  },
  'rotary-text': {
    style: {
      fontFamily: '"New York", "Playfair Display", Georgia, "Times New Roman", serif',
    },
    className: 'text-[19px] italic font-medium tracking-normal text-white/95',
  },
  performance: {
    style: {
      fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    },
    className: 'text-[14px] font-semibold uppercase tracking-[0.18em] text-white/85',
  },
  vinyl: {
    style: {
      fontFamily: 'Georgia, "Palatino Linotype", "Book Antiqua", serif',
    },
    className: 'text-[19px] font-bold tracking-[0.04em] text-amber-100/95',
  },
  noir: {
    style: {
      fontFamily: '"Impact", "Arial Narrow", "Helvetica Neue", sans-serif',
    },
    className: 'text-[18px] font-extrabold uppercase tracking-[0.2em] text-white',
  },
}

const FONT_OVERRIDE_STYLES: Record<
  Exclude<BrandFontStyle, 'auto'>,
  { style: CSSProperties; className: string }
> = {
  modern: {
    style: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
    },
    className: 'text-[18px] font-semibold tracking-tight text-white/95',
  },
  rounded: {
    style: {
      fontFamily: '"SF Pro Rounded", "Avenir Next", "Nunito", system-ui, sans-serif',
    },
    className: 'text-[17px] font-bold tracking-[0.04em] text-white/95',
  },
  script: {
    style: {
      fontFamily: '"Snell Roundhand", "Brush Script MT", "Segoe Script", Georgia, cursive',
    },
    className: 'text-[22px] font-semibold tracking-wide text-white/95',
  },
  serif: {
    style: {
      fontFamily: '"New York", "Playfair Display", Georgia, "Times New Roman", serif',
    },
    className: 'text-[19px] italic font-medium tracking-normal text-white/95',
  },
  mono: {
    style: {
      fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    },
    className: 'text-[14.5px] font-semibold uppercase tracking-[0.18em] text-white/90',
  },
  bold: {
    style: {
      fontFamily: '"Impact", "Arial Narrow", "Helvetica Neue", sans-serif',
    },
    className: 'text-[18px] font-extrabold uppercase tracking-[0.16em] text-white',
  },
}

export function VanshBrandMark({
  theme,
  name = 'Vansh',
  fontStyle = 'auto',
  visible = true,
  editable = false,
  className = '',
}: VanshBrandMarkProps) {
  const displayText = name.trim()
  if (!visible || !displayText) return null

  const spec =
    fontStyle !== 'auto' && FONT_OVERRIDE_STYLES[fontStyle]
      ? FONT_OVERRIDE_STYLES[fontStyle]
      : FONT_STYLES[theme] ?? FONT_STYLES.standard

  if (editable) {
    return (
      <button
        type="button"
        data-testid="vansh-brand-mark"
        aria-label={`Customize player name (${displayText})`}
        title="Tap to customize player name"
        onClick={(e) => {
          e.stopPropagation()
          triggerButtonHaptic()
          window.dispatchEvent(new CustomEvent(EDIT_BRAND_NAME_EVENT))
        }}
        style={spec.style}
        className={`press-spring pointer-events-auto inline-block max-w-[175px] cursor-pointer select-none truncate leading-none transition-all duration-300 hover:opacity-90 focus:outline-none ${spec.className} ${className}`}
      >
        {displayText}
      </button>
    )
  }

  return (
    <span
      data-testid="vansh-brand-mark"
      style={spec.style}
      className={`pointer-events-none inline-block max-w-[190px] select-none truncate leading-none transition-all duration-300 ${spec.className} ${className}`}
    >
      {displayText}
    </span>
  )
}
