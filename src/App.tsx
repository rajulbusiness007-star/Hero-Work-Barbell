/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import type { GymClassSession, PricingTier } from './data/gymData';

const WhyUsSection = lazy(() =>
  import('./components/WhyUsSection').then((m) => ({ default: m.WhyUsSection }))
);
const FacilityHighlightsSection = lazy(() =>
  import('./components/FacilityHighlightsSection').then((m) => ({
    default: m.FacilityHighlightsSection,
  }))
);
const ScheduleSection = lazy(() =>
  import('./components/ScheduleSection').then((m) => ({ default: m.ScheduleSection }))
);
const TrainersSection = lazy(() =>
  import('./components/TrainersSection').then((m) => ({ default: m.TrainersSection }))
);
const MemberSuccessSection = lazy(() =>
  import('./components/MemberSuccessSection').then((m) => ({
    default: m.MemberSuccessSection,
  }))
);
const MemberMilestonesSection = lazy(() =>
  import('./components/MemberMilestonesSection').then((m) => ({
    default: m.MemberMilestonesSection,
  }))
);
const GymVibeSection = lazy(() =>
  import('./components/GymVibeSection').then((m) => ({ default: m.GymVibeSection }))
);
const MacroCalculatorSection = lazy(() =>
  import('./components/MacroCalculatorSection').then((m) => ({
    default: m.MacroCalculatorSection,
  }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const LocationMapSection = lazy(() =>
  import('./components/LocationMapSection').then((m) => ({
    default: m.LocationMapSection,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const TrialBookingModal = lazy(() =>
  import('./components/TrialBookingModal').then((m) => ({
    default: m.TrialBookingModal,
  }))
);
const GymChatWidget = lazy(() =>
  import('./components/GymChatWidget').then((m) => ({ default: m.GymChatWidget }))
);

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [selectedBilling, setSelectedBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [reservedClassIds, setReservedClassIds] = useState<string[]>([]);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  function openGeneralTrialModal() {
    setSelectedTier(null);
    setModalOpen(true);
  }

  function handleSelectTier(tier: PricingTier, billing: 'monthly' | 'yearly') {
    setSelectedTier(tier);
    setSelectedBilling(billing);
    setModalOpen(true);
  }

  function handleToggleReserve(session: GymClassSession) {
    setReservedClassIds((prev) =>
      prev.includes(session.id)
        ? prev.filter((id) => id !== session.id)
        : [...prev, session.id]
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar onBookTrial={openGeneralTrialModal} />

        <main className="flex-1">
          <HeroSection onClaimPass={openGeneralTrialModal} />
          <Suspense fallback={null}>
            <WhyUsSection />
            <FacilityHighlightsSection />
            <ScheduleSection
              reservedIds={reservedClassIds}
              onToggleReserve={handleToggleReserve}
            />
            <TrainersSection />
            <MemberSuccessSection />
            <MemberMilestonesSection />
            <GymVibeSection />
            <MacroCalculatorSection onBookConsult={openGeneralTrialModal} />
            <PricingSection onSelectTier={handleSelectTier} />
            <FaqSection onBookTrial={openGeneralTrialModal} />
            <LocationMapSection onBookTrial={openGeneralTrialModal} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />

          {modalOpen && (
            <TrialBookingModal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              selectedTier={selectedTier}
              billing={selectedBilling}
            />
          )}

          <GymChatWidget />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
