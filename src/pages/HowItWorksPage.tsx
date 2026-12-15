import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HowItWorksHeroSection } from '@/components/sections/HowItWorksHeroSection';
import { HowItWorksStagesSection } from '@/components/sections/HowItWorksStagesSection';
import { HowItWorksPlatformSection } from '@/components/sections/HowItWorksPlatformSection';
import { HowItWorksLifecycleSection } from '@/components/sections/HowItWorksLifecycleSection';
import { CtaBannerSection } from '@/components/sections/CtaBannerSection';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function HowItWorksPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar
        activeLink="How It Works"
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />
      <main>
        <HowItWorksHeroSection />
        <HowItWorksStagesSection />
        <HowItWorksPlatformSection />
        <HowItWorksLifecycleSection />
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
