'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import {ArrowLeft, ArrowRight, Box} from 'lucide-react';
import {IMAGES} from '@/lib/figurines';
import FigurineModal from '@/components/FigurineModal';

type Role = 'center' | 'left' | 'right' | 'back';

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`;

const TRANSITION_CURVE = 'cubic-bezier(0.4, 0, 0.2, 1)';

export default function ToonhubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const animationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Preload all 4 figurine images on mount
  useEffect(() => {
    IMAGES.forEach((item, index) => {
      const img = new window.Image();
      img.referrerPolicy = 'no-referrer';
      img.onerror = () => {
        setFailedImages((prev) => ({...prev, [index]: true}));
      };
      img.src = item.src;
    });
  }, []);

  // Track responsive breakpoint (< 640px)
  useEffect(() => {
    const updateBreakpoint = () => {
      setIsMobile(window.innerWidth < 640);
    };
    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  // Cleanup animation lock timer on unmount
  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (direction: 'next' | 'prev') => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % IMAGES.length : (prev + 3) % IMAGES.length
      );
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
      animationTimeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 650);
    },
    [isAnimating]
  );

  // Keyboard navigation: Left/Right arrows rotate carousel; Escape closes modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isDiscoverOpen) {
        setIsDiscoverOpen(false);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate('prev');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDiscoverOpen, navigate]);

  const getRole = (index: number): Role => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % IMAGES.length) return 'left';
    if (index === (activeIndex + 1) % IMAGES.length) return 'right';
    return 'back';
  };

  const getRoleStyle = (role: Role): React.CSSProperties => {
    const baseTransition = `transform 650ms ${TRANSITION_CURVE}, filter 650ms ${TRANSITION_CURVE}, opacity 650ms ${TRANSITION_CURVE}, left 650ms ${TRANSITION_CURVE}`;

    if (role === 'center') {
      return {
        position: 'absolute',
        aspectRatio: '0.6 / 1',
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : 0,
        transition: baseTransition,
        willChange: 'transform, filter, opacity',
        pointerEvents: 'none',
      };
    }

    if (role === 'left') {
      return {
        position: 'absolute',
        aspectRatio: '0.6 / 1',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '20%' : '30%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition: baseTransition,
        willChange: 'transform, filter, opacity',
        pointerEvents: 'auto',
      };
    }

    if (role === 'right') {
      return {
        position: 'absolute',
        aspectRatio: '0.6 / 1',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '80%' : '70%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition: baseTransition,
        willChange: 'transform, filter, opacity',
        pointerEvents: 'auto',
      };
    }

    return {
      position: 'absolute',
      aspectRatio: '0.6 / 1',
      transform: 'translateX(-50%) scale(1)',
      filter: 'blur(4px)',
      opacity: 1,
      zIndex: 5,
      left: '50%',
      height: isMobile ? '13%' : '22%',
      bottom: isMobile ? '32%' : '12%',
      transition: baseTransition,
      willChange: 'transform, filter, opacity',
      pointerEvents: 'none',
    };
  };

  const activeFigurine = IMAGES[activeIndex];

  return (
    <main
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: activeFigurine.bg,
        transition: `background-color 650ms ${TRANSITION_CURVE}`,
        fontFamily: "var(--font-inter), 'Inter', sans-serif",
      }}
    >
      <div className="relative w-full overflow-hidden" style={{height: '100vh'}}>
        {/* 1. Grain Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* 2. Giant Ghost Text "3D SHAPE" */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
          style={{
            zIndex: 2,
            top: '18%',
            fontFamily: "var(--font-anton), 'Anton', sans-serif",
            fontSize: 'clamp(90px, 28vw, 380px)',
            fontWeight: 900,
            color: '#FFFFFF',
            opacity: 1,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          3D SHAPE
        </div>

        {/* 3. Top-left Brand Label "TOONHUB" */}
        <header
          className="absolute top-6 left-4 sm:left-8 text-xs font-semibold uppercase text-white select-none"
          style={{
            zIndex: 60,
            opacity: 0.9,
            letterSpacing: '0.18em',
          }}
        >
          TOONHUB
        </header>

        {/* 4. 4-Role Character Figurine Carousel */}
        <section
          aria-label="3D character figurine carousel"
          className="absolute inset-0"
          style={{zIndex: 3}}
        >
          {IMAGES.map((item, index) => {
            const role = getRole(index);
            const roleStyle = getRoleStyle(role);
            const isSideInteractive = role === 'left' || role === 'right';

            return (
              <div
                key={item.id}
                style={roleStyle}
                role={isSideInteractive ? 'button' : undefined}
                tabIndex={isSideInteractive ? 0 : undefined}
                aria-label={
                  role === 'left'
                    ? `Select previous figurine: ${item.name}`
                    : role === 'right'
                      ? `Select next figurine: ${item.name}`
                      : undefined
                }
                className={
                  isSideInteractive
                    ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-xl'
                    : undefined
                }
                onClick={
                  role === 'left'
                    ? () => navigate('prev')
                    : role === 'right'
                      ? () => navigate('next')
                      : undefined
                }
                onKeyDown={
                  isSideInteractive
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          navigate(role === 'left' ? 'prev' : 'next');
                        }
                      }
                    : undefined
                }
              >
                <div className="relative w-full h-full">
                  {failedImages[index] ? (
                    <div className="w-full h-full flex flex-col items-center justify-end pb-6 text-white/80">
                      <Box className="w-10 h-10 mb-2" strokeWidth={1.75} />
                      <span className="text-xs font-medium uppercase tracking-wider">
                        {item.name}
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 75vw, 55vw"
                      priority
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [index]: true}))
                      }
                      style={{
                        objectFit: 'contain',
                        objectPosition: 'bottom center',
                      }}
                      className="select-none"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* 5. Bottom-left Text + Nav Buttons */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{zIndex: 60, maxWidth: '320px'}}
        >
          <p
            className="font-bold uppercase tracking-widest mb-2 sm:mb-3 text-base sm:text-[22px] text-white"
            style={{opacity: 0.95, letterSpacing: '0.02em'}}
          >
            TOONHUB FIGURINES
          </p>
          <p
            className="hidden sm:block text-xs sm:text-sm text-white mb-4 sm:mb-5"
            style={{opacity: 0.85, lineHeight: 1.6}}
          >
            The artwork is stunning, shipped fully prepared. The finish is a
            vision, the 3D craft is flawless. Many thanks! Wishing you the win.
            Order now.
          </p>
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('prev')}
              aria-label="Previous figurine"
              className="toonhub-nav-btn w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              onClick={() => navigate('next')}
              aria-label="Next figurine"
              className="toonhub-nav-btn w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* 6. Bottom-right Link "DISCOVER IT" */}
        <div
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10"
          style={{zIndex: 60}}
        >
          <a
            href="#discover"
            onClick={(e) => {
              e.preventDefault();
              setIsDiscoverOpen(true);
            }}
            className="inline-flex items-center gap-2 sm:gap-3 text-white no-underline opacity-95 hover:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            style={{
              fontFamily: "var(--font-anton), 'Anton', sans-serif",
              fontSize: 'clamp(20px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              textTransform: 'uppercase',
            }}
          >
            <span>DISCOVER IT</span>
            <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8" strokeWidth={2.25} />
          </a>
        </div>
      </div>

      {/* Quick-view modal triggered by DISCOVER IT */}
      <FigurineModal
        isOpen={isDiscoverOpen}
        figurine={activeFigurine}
        activeIndex={activeIndex}
        totalCount={IMAGES.length}
        hasImageError={Boolean(failedImages[activeIndex])}
        onImageError={() =>
          setFailedImages((prev) => ({...prev, [activeIndex]: true}))
        }
        onClose={() => setIsDiscoverOpen(false)}
        onNavigate={navigate}
      />
    </main>
  );
}
