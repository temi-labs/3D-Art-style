'use client';

import Image from 'next/image';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, Box, X} from 'lucide-react';
import {FigurineItem} from '@/lib/figurines';

interface FigurineModalProps {
  isOpen: boolean;
  figurine: FigurineItem;
  activeIndex: number;
  totalCount: number;
  hasImageError: boolean;
  onImageError: () => void;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function FigurineModal({
  isOpen,
  figurine,
  activeIndex,
  totalCount,
  hasImageError,
  onImageError,
  onClose,
  onNavigate,
}: FigurineModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="discover-modal-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm"
          style={{zIndex: 70}}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            key="discover-modal-panel"
            initial={{opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            role="dialog"
            aria-modal="true"
            aria-labelledby="figurine-modal-title"
            className="relative w-full max-w-3xl bg-white text-neutral-900 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 items-stretch"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Studio Display Panel */}
            <div
              className="relative flex flex-col justify-between p-6 min-h-[280px] sm:min-h-[380px] transition-colors duration-500"
              style={{backgroundColor: figurine.panel}}
            >
              <div className="flex items-center justify-between text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] opacity-90">
                  TOONHUB
                </span>
                <span className="text-xs font-semibold tabular-nums tracking-wider opacity-90">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
              </div>

              <div className="relative flex-1 my-4 min-h-[200px] sm:min-h-[260px]">
                {hasImageError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 rounded-xl bg-white/15 text-white p-6 text-center">
                    <Box className="w-10 h-10 opacity-90" strokeWidth={1.75} />
                    <span className="text-sm font-medium">{figurine.name}</span>
                  </div>
                ) : (
                  <Image
                    src={figurine.src}
                    alt={figurine.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 384px"
                    className="object-contain object-center select-none"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={onImageError}
                  />
                )}
              </div>

              <div className="flex items-center justify-between text-white/90 text-xs">
                <span>{figurine.colorway}</span>
                <span className="tabular-nums font-medium">{figurine.dimensions}</span>
              </div>
            </div>

            {/* Right Editorial Spec Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 bg-white">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-medium">
                    <span>{figurine.edition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{figurine.material}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{figurine.dimensions}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close figurine details"
                    className="w-9 h-9 -mt-1 -mr-1 rounded-full flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                  >
                    <X className="w-5 h-5" strokeWidth={2} />
                  </button>
                </div>

                <h2
                  id="figurine-modal-title"
                  className="text-3xl sm:text-4xl uppercase tracking-tight text-neutral-900 mb-3"
                  style={{fontFamily: "var(--font-anton), 'Anton', sans-serif"}}
                >
                  {figurine.name}
                </h2>

                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {figurine.description}
                </p>

                <div className="border-t border-neutral-200 pt-4 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                    Studio Palette
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                        style={{backgroundColor: figurine.bg}}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-mono tabular-nums text-neutral-700">
                        {figurine.bg}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                        style={{backgroundColor: figurine.panel}}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-mono tabular-nums text-neutral-700">
                        {figurine.panel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('prev')}
                    aria-label="Previous figurine"
                    className="w-10 h-10 rounded-full border border-neutral-300 text-neutral-800 hover:bg-neutral-100 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={2.25} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('next')}
                    aria-label="Next figurine"
                    className="w-10 h-10 rounded-full border border-neutral-300 text-neutral-800 hover:bg-neutral-100 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                >
                  Back to Showcase
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
