import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, RotateCcw, X } from 'lucide-react'
import { triggerButtonHaptic } from '../services/hapticsService.ts'
import type { BrandFontStyle, GlassSettings } from '../types/music.ts'
import { BRAND_FONT_OPTIONS, VanshBrandMark } from './VanshBrandMark.tsx'

interface BrandNameModalProps {
  open: boolean
  settings: GlassSettings
  onSave: (patch: Partial<GlassSettings>) => void
  onClose: () => void
}

export function BrandNameModal({ open, settings, onSave, onClose }: BrandNameModalProps) {
  const [draftName, setDraftName] = useState(settings.brandName)
  const [draftFont, setDraftFont] = useState<BrandFontStyle>(settings.brandFontStyle)
  const [draftVisible, setDraftVisible] = useState(settings.showBrandName)

  useEffect(() => {
    if (open) {
      setDraftName(settings.brandName)
      setDraftFont(settings.brandFontStyle)
      setDraftVisible(settings.showBrandName)
    }
  }, [open, settings.brandName, settings.brandFontStyle, settings.showBrandName])

  const handleApply = () => {
    triggerButtonHaptic()
    const trimmed = draftName.trim()
    onSave({
      brandName: trimmed || 'Vansh',
      brandFontStyle: draftFont,
      showBrandName: trimmed ? draftVisible : false,
    })
    onClose()
  }

  const handleReset = () => {
    triggerButtonHaptic()
    setDraftName('Vansh')
    setDraftFont('auto')
    setDraftVisible(true)
    onSave({
      brandName: 'Vansh',
      brandFontStyle: 'auto',
      showBrandName: true,
    })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="brand-name-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3.5 backdrop-blur-sm sm:items-center"
        >
          <motion.div
            data-testid="brand-name-modal"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass no-scrollbar relative max-h-[86vh] w-full max-w-[390px] overflow-y-auto rounded-[30px] p-5"
          >
            <div className="relative z-10 flex flex-col gap-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[17px] font-bold tracking-tight text-white">
                    Player Signature
                  </h2>
                  <p className="text-[11.5px] text-white/60">
                    Customize your corner name across every theme
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close name editor"
                  className="liquid-glass-dark-capsule press-spring flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Live Styled Preview */}
              <div className="liquid-glass-dark-capsule flex min-h-[60px] items-center justify-center rounded-[22px] px-4 py-3">
                {draftVisible && draftName.trim() ? (
                  <VanshBrandMark
                    theme={settings.interfaceMode}
                    name={draftName}
                    fontStyle={draftFont}
                    visible
                    className="text-[24px]"
                  />
                ) : (
                  <span className="text-xs font-medium text-white/45">
                    Hidden on player screen
                  </span>
                )}
              </div>

              {/* Custom Name Input */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="modal-brand-name-input"
                  className="px-1 text-[11px] font-semibold uppercase tracking-wider text-white/65"
                >
                  Display Name
                </label>
                <div className="liquid-glass-dark-capsule flex items-center gap-2 rounded-full px-4 py-2.5">
                  <input
                    id="modal-brand-name-input"
                    data-testid="modal-brand-name-input"
                    type="text"
                    maxLength={24}
                    value={draftName}
                    onChange={(e) => {
                      setDraftName(e.target.value)
                      if (!draftVisible && e.target.value.trim()) {
                        setDraftVisible(true)
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleApply()
                    }}
                    placeholder="Enter name (e.g. Vansh)"
                    className="w-full bg-transparent text-sm font-medium text-white placeholder:text-white/40 focus:outline-none"
                  />
                  {draftName && (
                    <button
                      type="button"
                      onClick={() => setDraftName('')}
                      aria-label="Clear name"
                      className="press-spring flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Font Style Picker */}
              <div>
                <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  Signature Font
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {BRAND_FONT_OPTIONS.map((opt) => {
                    const active = draftFont === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          triggerButtonHaptic()
                          setDraftFont(opt.id)
                        }}
                        className={`press-spring rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                          active
                            ? 'liquid-glass-interactive liquid-glass-selected text-white'
                            : 'liquid-glass-dark-capsule text-white/75 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Visibility Toggle */}
              <div className="liquid-glass-dark-capsule flex items-center justify-between rounded-[22px] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-white">Show Name on Player</p>
                  <p className="text-[11px] text-white/58">Display signature in top-left corner</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftVisible}
                  aria-label="Show player name"
                  onClick={() => {
                    triggerButtonHaptic()
                    setDraftVisible((v) => !v)
                  }}
                  className={`soft-toggle-track relative h-7 w-12 shrink-0 rounded-full p-0.5 transition-colors ${
                    draftVisible ? 'bg-sky-400/60' : 'bg-white/[0.13]'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className={`block h-6 w-6 rounded-full bg-white shadow-[0_3px_10px_rgba(0,0,0,0.35)] ${
                      draftVisible ? 'ml-auto' : 'mr-auto'
                    }`}
                  />
                </button>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center gap-2.5 pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleApply}
                  className="liquid-glass-interactive flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-white"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save Name</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleReset}
                  className="liquid-glass-dark-capsule flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-white/85 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Vansh</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
