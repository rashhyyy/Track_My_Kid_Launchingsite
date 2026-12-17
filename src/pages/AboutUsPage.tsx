import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AboutHeroSection } from '@/components/sections/AboutHeroSection';
import { AboutProblemSection } from '@/components/sections/AboutProblemSection';
import { AboutGuidesSection } from '@/components/sections/AboutGuidesSection';
import { AboutIntegratedAndCtaSection } from '@/components/sections/AboutIntegratedAndCtaSection';
import { AboutTeamSection } from '@/components/sections/AboutTeamSection';
import { WaitlistModal } from '@/components/waitlist/WaitlistModal';

export function AboutUsPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#0F2942]">
      <Navbar
        activeLink="About Us"
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />
      <main>
        <AboutHeroSection />
        <AboutProblemSection />
        <AboutGuidesSection />
        <AboutIntegratedAndCtaSection
          onOpenWaitlist={() => setWaitlistOpen(true)}
        />
        <AboutTeamSection />
      </main>
      <Footer onOpenWaitlist={() => setWaitlistOpen(true)} />
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}
