import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Dumbbell,
  Play,
  Plus,
  Users,
  X,
} from 'lucide-react';
import {
  FACILITY_HIGHLIGHTS,
  GYM_INFO,
  HERO_MEDIA,
  MEMBER_TESTIMONIALS,
  TRAINER_PROFILES,
  WHY_US_PILLARS,
} from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onClaimPass: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onClaimPass }: HeroSectionProps) {
  const headCoach = TRAINER_PROFILES[0];
  const activeLiftersMetric = WHY_US_PILLARS[3]?.metric ?? '1,400+ Active Lifters';
  const tourDialogRef = useRef<HTMLDialogElement | null>(null);
  const [activeTourIndex, setActiveTourIndex] = useState(0);

  function openFloorTour() {
    setActiveTourIndex(0);
    tourDialogRef.current?.showModal();
  }

  function closeFloorTour() {
    tourDialogRef.current?.close();
  }

  const activeZone = FACILITY_HIGHLIGHTS[activeTourIndex] ?? FACILITY_HIGHLIGHTS[0];

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] flex flex-col justify-between pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 overflow-clip bg-[#09090B]"
    >
      {/* Background Layer: Luminous Electric-Cobalt + Volt Aura, Orbital Rings & Full-Bleed Athlete */}
      <div className="absolute inset-0 z-0 isolation-auto">
        <motion.div
          initial={{ scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            eager={true}
            fetchPriority="high"
            width={960}
            height={540}
            fallbackLabel={GYM_INFO.fullName}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Luminous radial aura: electric cobalt depth + Ironwork volt rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgba(37,99,235,0.22),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_40%_at_50%_38%,rgba(200,255,0,0.14),transparent_68%)]"
        />

        {/* Subtle geometric orbital rings framing the athlete center-stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[min(78vw,640px)] aspect-square rounded-full border border-white/[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[min(96vw,820px)] aspect-square rounded-full border border-[#C8FF00]/[0.08]"
        />

        {/* Directional contrast scrims ensuring >= 4.5:1 legibility for all HUD cards & display type */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090B]/85 via-[#09090B]/25 to-[#09090B]/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/80 via-transparent to-[#09090B]/80"
        />
      </div>

      {/* Foreground HUD Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-8 lg:gap-10">
        {/* TOP LAYER: Status Pill + Massive Layered Display Typography */}
        <div className="text-center max-w-5xl mx-auto pt-2 sm:pt-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full hero-glass-dark mb-4 sm:mb-5"
          >
            <span
              className="w-2 h-2 rounded-full bg-[#C8FF00] beacon-dot shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#C8FF00]">
              24/7 Powerlifting &amp; Performance · {GYM_INFO.city}
            </span>
          </motion.div>

          <div className="relative">
            {/* Ghosted depth layer behind main display title */}
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none select-none absolute inset-x-0 -top-2 font-display font-bold uppercase tracking-tight leading-[0.94] text-[clamp(3.25rem,1.6rem+5.8vw,6.25rem)] text-outline-volt opacity-65"
            >
              Crush Your Limits
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="relative font-display font-bold uppercase tracking-tight text-white leading-[0.94] text-[clamp(3rem,1.5rem+5.5vw,5.75rem)] text-balance drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              Crush Your Limits
            </motion.h1>
          </div>
        </div>

        {/* MIDDLE LAYER: Left Floor Tour Trigger & Right Manifesto + High-Contrast CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
          {/* Left: Floor Video / Tour Preview Trigger */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 flex justify-start"
          >
            <button
              type="button"
              onClick={openFloorTour}
              className="group inline-flex items-center gap-3.5 px-4 py-3 rounded-full hero-glass-dark hover:border-[#C8FF00]/60 active:scale-[0.98] transition-[border-color,transform] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
            >
              <span className="w-11 h-11 rounded-full bg-[#C8FF00] text-[#09090B] flex items-center justify-center shadow-[0_0_24px_rgba(200,255,0,0.35)] group-hover:scale-105 transition-transform duration-150 shrink-0">
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span className="text-left min-w-0">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white group-hover:text-[#C8FF00] transition-colors">
                  Tour The Floor
                </span>
                <span className="block text-xs text-zinc-300 truncate">
                  42 Racks · Turf · Contrast Suite
                </span>
              </span>
            </button>
          </motion.div>

          {/* Center spacer on desktop so athlete remains unobstructed */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

          {/* Right: Manifesto & Primary/Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 flex flex-col items-start lg:items-end text-left lg:text-right gap-4"
          >
            <div className="hero-glass-dark rounded-2xl p-4 sm:p-5 w-full max-w-sm">
              <div className="flex items-center lg:justify-end gap-2.5 mb-2.5">
                <span
                  aria-hidden="true"
                  className="w-6 h-[2px] bg-[#C8FF00] rounded-full shrink-0"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8FF00]">
                  Ironwork Standard
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-zinc-100 leading-relaxed mb-4">
                {HERO_MEDIA.manifesto}
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-2.5">
                <button
                  type="button"
                  onClick={onClaimPass}
                  className="min-h-[48px] px-5 py-3 bg-[#C8FF00] text-[#09090B] font-bold text-sm rounded-xl hover:bg-[#D9FF4D] hover:shadow-[0_10px_28px_rgba(200,255,0,0.3)] active:scale-[0.98] transition-[background-color,box-shadow,transform] duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
                >
                  <span>Claim Your Free Pass</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href="#schedule"
                  className="min-h-[48px] px-4 py-3 border border-white/20 bg-white/[0.06] text-white font-semibold text-sm rounded-xl hover:border-[#C8FF00]/70 hover:text-[#C8FF00] hover:bg-white/[0.1] active:scale-[0.98] transition-[border-color,color,background-color,transform] duration-150 inline-flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
                >
                  Browse Class Schedule
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM HUD ROW: Active Lifters Pill + Facility Telemetry Card + Head Coach Spotlight */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Bottom-Left: 1,400+ Active Lifters Glassmorphic Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="md:col-span-6 lg:col-span-3"
            >
              <a
                href="#member-success"
                className="block hero-glass-dark rounded-2xl p-4 sm:p-5 hover:border-[#C8FF00]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    1,400+
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#C8FF00]">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    Austin, TX
                  </span>
                </div>
                <p className="text-xs font-medium text-zinc-300 mb-3.5">
                  {activeLiftersMetric.replace('1,400+ ', '')} · Zero Ego Floor
                </p>

                <div className="flex items-center">
                  <div className="flex -space-x-2.5">
                    {MEMBER_TESTIMONIALS.map((member) => (
                      <div
                        key={member.id}
                        className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#09090B] bg-zinc-900 shrink-0"
                      >
                        <ResilientImage
                          src={member.image}
                          alt={member.imageAlt}
                          width={36}
                          height={36}
                          eager={true}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="w-9 h-9 -ml-2.5 rounded-full bg-[#C8FF00] text-[#09090B] ring-2 ring-[#09090B] flex items-center justify-center font-bold shrink-0">
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.div>

            {/* Bottom-Center: High-Contrast Facility Telemetry Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="md:col-span-12 lg:col-span-5 order-first lg:order-none"
            >
              <div className="hero-glass-light rounded-2xl p-4 sm:p-5 text-[#09090B]">
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <Dumbbell className="w-4 h-4 text-[#09090B] shrink-0" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-bold tracking-tight truncate">
                      Facility Telemetry · South Congress
                    </span>
                  </div>
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#09090B] bg-[#C8FF00] px-2.5 py-0.5 rounded-full shrink-0">
                    24/7 Access
                  </span>
                </div>

                {/* Capacity / Calibration Bar */}
                <div
                  className="w-full h-2.5 rounded-full bg-zinc-200 overflow-hidden mb-4"
                  role="img"
                  aria-label="42 calibrated competition racks and 12 oak platforms active 24/7"
                >
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#2563EB] via-[#09090B] to-[#84CC16]" />
                </div>

                <div className="grid grid-cols-3 gap-3 pt-1 border-t border-zinc-900/10">
                  {HERO_MEDIA.metrics.map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <div className="font-display text-lg sm:text-xl font-bold text-[#09090B] leading-tight truncate">
                        {metric.value}
                      </div>
                      <div className="text-[11px] font-medium text-zinc-700 truncate">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom-Right: Head Coach Marcus Vance Spotlight Card */}
            {headCoach && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO }}
                className="md:col-span-6 lg:col-span-4"
              >
                <div className="hero-glass-dark rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                  <div className="w-16 h-20 sm:w-[72px] sm:h-[88px] rounded-xl overflow-hidden border border-white/15 bg-zinc-900 shrink-0">
                    <ResilientImage
                      src={headCoach.image}
                      alt={headCoach.imageAlt}
                      width={72}
                      height={88}
                      eager={true}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8FF00] mb-0.5">
                      {headCoach.role}
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-tight truncate">
                      {headCoach.name}
                    </h2>
                    <p className="text-xs text-zinc-300 truncate mb-3">
                      {headCoach.credentials}
                    </p>

                    <div className="flex items-center gap-2">
                      <a
                        href="#trainers"
                        className="min-h-[36px] px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-semibold text-white hover:border-[#C8FF00]/60 hover:text-[#C8FF00] transition-colors inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
                      >
                        <span>Coaches</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <a
                        href="#schedule"
                        aria-label="Browse class schedule with Marcus Vance"
                        className="min-h-[36px] px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-semibold text-zinc-200 hover:border-[#C8FF00]/60 hover:text-[#C8FF00] transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
                      >
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>Schedule</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Explore Floor & Coaching Anchor */}
          <div className="flex justify-center pt-1">
            <a
              href="#why-us"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 hover:text-[#C8FF00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] rounded-sm py-1 px-2"
            >
              <span>Explore Floor &amp; Coaching</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Native Accessible Floor Tour Preview Dialog */}
      <dialog
        ref={tourDialogRef}
        aria-labelledby="floor-tour-title"
        onClick={(e) => {
          if (e.target === tourDialogRef.current) {
            closeFloorTour();
          }
        }}
        className="m-auto w-[min(92vw,720px)] rounded-2xl bg-[#121216] text-zinc-100 border border-white/15 p-0 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C8FF00]">
                {GYM_INFO.fullName} · {GYM_INFO.addressLine1}
              </span>
              <h2
                id="floor-tour-title"
                className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mt-0.5"
              >
                Facility Floor Tour
              </h2>
            </div>
            <button
              type="button"
              onClick={closeFloorTour}
              aria-label="Close floor tour"
              className="min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] border border-white/10 text-zinc-300 hover:text-white hover:border-[#C8FF00]/60 inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {activeZone && (
            <div className="space-y-4">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-zinc-950">
                <ResilientImage
                  src={activeZone.image}
                  alt={activeZone.imageAlt}
                  width={720}
                  height={405}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/60 to-transparent">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#C8FF00]">
                    {activeZone.zone} · {activeZone.spec}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white uppercase">
                    {activeZone.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-200 mt-1">
                    {activeZone.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FACILITY_HIGHLIGHTS.map((zone, idx) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveTourIndex(idx)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF00] ${
                      idx === activeTourIndex
                        ? 'bg-[#C8FF00] text-[#09090B] border-[#C8FF00] font-bold'
                        : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase opacity-80">
                      {zone.code}
                    </span>
                    <span className="block text-xs truncate">{zone.zone}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                <span className="font-mono text-xs text-zinc-400">
                  {GYM_INFO.hoursMember}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    closeFloorTour();
                    onClaimPass();
                  }}
                  className="min-h-[44px] px-5 py-2.5 bg-[#C8FF00] text-[#09090B] font-bold text-sm rounded-lg hover:bg-[#D9FF4D] inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Claim Your Free Pass</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}