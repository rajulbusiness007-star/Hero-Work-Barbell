import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Flame } from 'lucide-react';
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
      className="relative sm:min-h-[calc(100dvh-4rem)] flex flex-col sm:flex-row sm:items-end pb-10 sm:pb-14 sm:pt-28 overflow-x-clip bg-[#09090B]"
    >
      {/* Crisp Upper Hero Media: Dedicated unblurred showcase on mobile, full-bleed on tablet/desktop */}
      <div className="relative h-[46dvh] min-h-[280px] max-h-[420px] w-full sm:max-h-none sm:h-full sm:absolute sm:inset-0 z-0 overflow-hidden bg-[#09090B]">
        <ResilientImage
          src="/images/hero_amber_cover.webp"
          alt="Muscular athlete gripping a loaded steel barbell under warm ember rim lighting inside Ironwork Barbell in Austin, Texas"
          eager={true}
          fetchPriority="high"
          width={1024}
          height={576}
          fallbackLabel={GYM_INFO.fullName}
          className="w-full h-full object-cover object-[56%_20%] sm:object-[center_24%] brightness-[1.12] contrast-[1.1] saturate-[1.35]"
        />

        {/* Localized bottom transition gradient — leaves upper hero 100% clear and unblurred */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-[38%] bg-gradient-to-t from-[#09090B] via-[#09090B]/40 to-transparent"
        />

        {/* Subtle bottom-left vignette on desktop to anchor headline readability without dimming upper photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 bg-[radial-gradient(ellipse_58%_46%_at_18%_90%,rgba(9,9,11,0.72)_0%,transparent_72%)]"
        />
      </div>

      {/* Editorial Foreground: Left Command Column + Right Unified Telemetry Card */}
      <div className="relative z-10 pt-5 sm:pt-0 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-end">
          {/* Left: Status Badge, Crisp Display Headline, Concise Copy & Dual CTAs */}
          <div className="lg:col-span-7 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full hero-glass-dark mb-4 sm:mb-5"
            >
              <span
                className="w-2 h-2 rounded-full bg-[#C8FF00] beacon-dot shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase text-[#D4FF1A]">
                24/7 Powerlifting &amp; Performance · {GYM_INFO.city}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.03] text-[clamp(2.35rem,1.45rem+4.5vw,5.25rem)] text-balance mb-3.5 sm:mb-4 drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]"
            >
              Crush Your Limits
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.09, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-base text-zinc-100 leading-relaxed max-w-md mb-6 sm:mb-7"
            >
              Calibrated competition racks, 40m turf conditioning, and an infrared sauna + 39°F cold plunge suite in South Congress.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <button
                type="button"
                onClick={onClaimPass}
                className="min-h-[50px] px-7 py-3.5 bg-[#C8FF00] text-[#09090B] font-bold text-sm sm:text-base rounded-xl hover:bg-[#D9FF4D] hover:shadow-[0_10px_32px_rgba(200,255,0,0.38)] active:scale-[0.98] transition-[background-color,box-shadow,transform] duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>Claim Your Free Pass</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#schedule"
                className="min-h-[50px] px-6 py-3.5 hero-glass-dark text-zinc-100 font-semibold text-sm sm:text-base rounded-xl hover:border-[#C8FF00]/80 hover:text-[#D4FF1A] active:scale-[0.98] transition-[border-color,color,transform] duration-150 inline-flex items-center justify-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
              >
                Browse Class Schedule
              </a>
            </motion.div>
          </div>

          {/* Right: Single Unified Floor Telemetry Card + Explore Link */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5 sm:gap-4"
          >
            <div className="hero-glass-dark rounded-2xl p-4 sm:p-5 w-full lg:max-w-md border border-white/15">
              <div className="flex items-center justify-between gap-3 mb-3.5 pb-3 border-b border-white/12">
                <div className="flex items-center gap-2 min-w-0">
                  <Flame className="w-4 h-4 text-[#FF6B1A] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-100">
                    South Congress Floor
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D4FF1A] shrink-0">
                  Open 24/7
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {HERO_MEDIA.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <div className="font-display text-lg sm:text-2xl font-bold text-white leading-tight">
                      {metric.value}
                    </div>
                    <div className="text-[11px] text-zinc-300 mt-0.5 leading-snug">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#why-us"
              className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-zinc-200 hover:text-[#D4FF1A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] rounded-sm py-1"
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
