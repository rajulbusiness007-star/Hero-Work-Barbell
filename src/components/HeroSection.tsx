import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Flame } from 'lucide-react';
import { HERO_AMBER_COVER_DATA_URI } from '../assets/heroAmberCover';
import { GYM_INFO, HERO_MEDIA } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onClaimPass: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onClaimPass }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] flex items-end pb-10 pt-24 sm:pb-14 sm:pt-28 overflow-clip bg-[#09090B]"
    >
      {/* Full-Bleed User Cover Photo with Warm Ember Rim Atmosphere */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.03, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={HERO_AMBER_COVER_DATA_URI}
            alt="Muscular athlete gripping a loaded steel barbell under warm ember rim lighting inside Ironwork Barbell in Austin, Texas"
            eager={true}
            fetchPriority="high"
            width={1024}
            height={576}
            fallbackLabel={GYM_INFO.fullName}
            className="w-full h-full object-cover object-[center_28%]"
          />
        </motion.div>

        {/* Subtle warm ember + volt atmospheric glow harmonizing photo with page palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_40%,rgba(255,107,26,0.12),transparent_70%)]"
        />

        {/* Directional contrast scrims keeping upper/center photo clean while anchoring bottom typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#09090B]/45 to-transparent"
        />
      </div>

      {/* Clean Editorial Foreground: Left Command Column + Right Unified Telemetry Card */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Status Badge, Crisp Display Headline, Concise Copy & Dual CTAs */}
          <div className="lg:col-span-7 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full hero-glass-dark mb-5"
            >
              <span
                className="w-2 h-2 rounded-full bg-[#C8FF00] beacon-dot shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.1em] uppercase text-[#C8FF00]">
                24/7 Powerlifting &amp; Performance · {GYM_INFO.city}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.04] text-[clamp(2.75rem,1.6rem+4.5vw,5.25rem)] text-balance mb-4 drop-shadow-[0_10px_28px_rgba(0,0,0,0.7)]"
            >
              Crush Your Limits
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-md mb-7"
            >
              Calibrated competition racks, 40m turf conditioning, and an infrared sauna + 39°F cold plunge suite in South Congress.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onClaimPass}
                className="min-h-[50px] px-7 py-3.5 bg-[#C8FF00] text-[#09090B] font-bold text-sm sm:text-base rounded-xl hover:bg-[#D9FF4D] hover:shadow-[0_10px_30px_rgba(200,255,0,0.28)] active:scale-[0.98] transition-[background-color,box-shadow,transform] duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>Claim Your Free Pass</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#schedule"
                className="min-h-[50px] px-6 py-3.5 hero-glass-dark text-zinc-100 font-semibold text-sm sm:text-base rounded-xl hover:border-[#C8FF00]/70 hover:text-[#C8FF00] active:scale-[0.98] transition-[border-color,color,transform] duration-150 inline-flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
              >
                Browse Class Schedule
              </a>
            </motion.div>
          </div>

          {/* Right: Single Unified Floor Telemetry Card + Explore Link */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4"
          >
            <div className="hero-glass-dark rounded-2xl p-5 w-full max-w-md border border-white/15">
              <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <Flame className="w-4 h-4 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-200 truncate">
                    South Congress Floor
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C8FF00] shrink-0">
                  Open 24/7
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {HERO_MEDIA.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <div className="font-display text-xl sm:text-2xl font-bold text-white leading-tight truncate">
                      {metric.value}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 truncate">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#why-us"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-zinc-300 hover:text-[#C8FF00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] rounded-sm py-1"
            >
              <span>Explore Floor &amp; Coaching</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
