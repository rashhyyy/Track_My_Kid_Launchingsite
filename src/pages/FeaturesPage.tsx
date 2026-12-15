import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FeaturesHeroSection } from '@/components/sections/FeaturesHeroSection';
import { FeaturesParentSection } from '@/components/sections/FeaturesParentSection';
import { FeaturesDriverSection } from '@/components/sections/FeaturesDriverSection';
import { FeaturesRoadmapAndCtaSection } from '@/components/sections/FeaturesRoadmapAndCtaSection';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function FeaturesPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar
        activeLink="Features"
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />
      <main>
        <FeaturesHeroSection />
        <FeaturesParentSection />
        <FeaturesDriverSection />
        <FeaturesRoadmapAndCtaSection />
      </main>
      <Footer onOpenWaitlist={() => setWaitlistOpen(true)} />
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}
