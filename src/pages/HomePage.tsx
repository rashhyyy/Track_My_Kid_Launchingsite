import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { AnnouncementBanner } from '@/components/sections/AnnouncementBanner';
import { PlatformSection } from '@/components/sections/PlatformSection';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { SolutionSection } from '@/components/sections/SolutionSection';
import { TwoApplicationsSection } from '@/components/sections/TwoApplicationsSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { WhyTrackMyKidSection } from '@/components/sections/WhyTrackMyKidSection';
import { AppShowcaseSection } from '@/components/sections/AppShowcaseSection';
import { SafetyPrivacySection } from '@/components/sections/SafetyPrivacySection';
import { AboutUsSection } from '@/components/sections/AboutUsSection';
import { PreLaunchWaitlistSection } from '@/components/sections/PreLaunchWaitlistSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBannerSection } from '@/components/sections/CtaBannerSection';
import { Footer } from '@/components/layout/Footer';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function HomePage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar activeLink="Home" onOpenWaitlist={() => setWaitlistOpen(true)} />
      <main>
        <HeroSection onOpenWaitlist={() => setWaitlistOpen(true)} />
        <AnnouncementBanner onOpenWaitlist={() => setWaitlistOpen(true)} />
        <PlatformSection />
        <ChallengeSection />
        <SolutionSection />
        <TwoApplicationsSection onOpenWaitlist={() => setWaitlistOpen(true)} />
        <HowItWorksSection />
        <WhyTrackMyKidSection />
        <AppShowcaseSection />
        <SafetyPrivacySection />
        <AboutUsSection />
        <PreLaunchWaitlistSection />
        <FaqSection />
        <CtaBannerSection onOpenWaitlist={() => setWaitlistOpen(true)} />
      </main>
      <Footer onOpenWaitlist={() => setWaitlistOpen(true)} />
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}
